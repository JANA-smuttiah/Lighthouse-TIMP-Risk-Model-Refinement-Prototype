(() => {
  const data = window.lhCofWorkbook;
  const state = {impact: 'FATALITY', people: 'fatalities', scenario: 6, route: '', model: 'all', changed: false, sort: 'source', page: 0,
    detail: false, selectedRow: null, structure: null, zoom: 1, radius: 90, layers: {pipeline: true, structures: true, scenario: true, context: true}};
  const scenarios = [
    ['PLI', 'Pinhole leak · ignition'], ['PLNI', 'Pinhole leak · no ignition'],
    ['MLI', 'Medium leak · ignition'], ['MLNI', 'Medium leak · no ignition'],
    ['LLI', 'Large leak · ignition'], ['LLNI', 'Large leak · no ignition'],
    ['RI', 'Full-bore rupture · ignition'], ['RNI', 'Full-bore rupture · no ignition']
  ];
  const summaryOrder = [4, 5, 2, 3, 0, 1, 6, 7];
  const segmentOrder = [11, 12, 9, 10, 7, 8, 13, 14];
  const comparisonHeaders = ['ContinuousRouteId', 'FromMeasure', 'ToMeasure', 'impact_model', 'ds1_FromMeasure', 'ds1_ToMeasure', 'cof_v1_StructureCount', 'cof_v1_RI_USD', 'ds2_FromMeasure', 'ds2_ToMeasure', 'cof_v2_StructureCount', 'cof_v2_RI_USD', 'cof_match', 'StructureCount_Match', 'cof_RI_USD_Difference'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
  const number = value => value !== null && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
  const label = value => String(value).toLowerCase().replaceAll('_', ' ').replace(/\b\w/g, char => char.toUpperCase());
  const format = (value, currency = false) => {
    const parsed = number(value);
    return parsed === null ? 'Unavailable' : new Intl.NumberFormat('en-US', currency ? {maximumFractionDigits: 2} : {maximumFractionDigits: 3}).format(parsed) + (currency ? ' RU' : '');
  };
  const source = (sheet, row) => `${sheet}!row ${row}`;
  const changed = row => row.values[12] === '0' || row.values[13] === '0';
  const issue = row => number(row.values[14]) === null;
  const filtered = () => {
    const rows = data.comparison.filter(row => String(row.values[0] ?? '').toLowerCase().includes(state.route.toLowerCase())
      && (state.model === 'all' || row.values[3] === state.model)
      && (!state.changed || changed(row) || issue(row)));
    if (state.sort === 'difference') rows.sort((a, b) => {
      const left = number(a.values[14]), right = number(b.values[14]);
      return left === null ? right === null ? 0 : 1 : right === null ? -1 : right - left;
    });
    return rows;
  };
  const options = (items, selected) => items.map(([value, text]) => `<option value="${escape(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${escape(text)}</option>`).join('');
  const selector = (name, title, items, selected) => `<label>${title}<select data-cof-control="${name}" aria-label="${title}">${options(items, selected)}</select></label>`;
  const spot = {metric: 'ALL', version: 0, group: 'segment', asset: '', scope: 'asset', lookup: 'REPAIR', people: 'fatalities'};
  const consequenceModels = data.summary.map(row => row.values[0]);
  let routeRanges = [];
  const inRange = row => !routeRanges.length || routeRanges.some(range => String(row.route) === range.route && Number(row.from) < range.to && Number(row.to) > range.from);
  const routeBounds = new Map();
  const recordBounds = (route, from, to) => {
    if (number(route) === null || number(from) === null || number(to) === null || Number(from) >= Number(to)) return;
    const key = String(route), previous = routeBounds.get(key);
    routeBounds.set(key, {from:Math.min(previous?.from ?? Infinity,Number(from)),to:Math.max(previous?.to ?? -Infinity,Number(to))});
  };
  data.comparison.forEach(({values:v}) => { recordBounds(v[0],v[4],v[5]); recordBounds(v[0],v[8],v[9]); });
  data.segment.forEach(run => run.rows.forEach(({values:v}) => recordBounds(v[1],v[2],v[3])));
  const impactColors = ['#51B0B0','#82ACFF','#1F355E','#24B4E9','#427EC3','#55C390','#C99459','#9B72AA','#D3788C','#80904C'];
  const bufferView = {zoom: 1, pipeline: true, buffer: true, structures: true};
  let mapOpen = false;
  let detachedMap = null;
  const activeDetachedMap = () => {
    if (detachedMap?.window.closed) detachedMap = null;
    return detachedMap;
  };
  const defaultStructureColor = '#c99459';
  const demoStructureTypes = ['Residential','Commercial','School','Shed','Hospital'];
  let structureTypeFor = () => undefined;
  const structureColors = new Map();
  const structureColor = type => structureColors.get(type) || defaultStructureColor;
  const paintStructureColors = root => {
    root.querySelectorAll('[data-cof-structure-type]').forEach(node => {
      node.setAttribute('fill',structureColor(node.dataset.cofStructureType));
    });
    root.querySelectorAll('[data-cof-structure-legend]').forEach(legend => {
      const count = legend.dataset.cofStructureLegend;
      const types = legend.closest('.lh-cof-satellite-map').querySelectorAll('[data-cof-structure-type]');
      const totals = new Map();
      types.forEach(node => {
        const type = node.dataset.cofStructureType;
        totals.set(type,(totals.get(type) || 0) + 1);
      });
      legend.innerHTML = structureColors.size && totals.size
        ? [...totals].map(([type,total]) => `<span><i style="background:${structureColor(type)}"></i>${escape(type)}<b>${format(total)}</b></span>`).join('')
        : `<span><i style="background:${defaultStructureColor}"></i>Structures<b data-cof-legend-value="structures">${escape(count)}</b></span>`;
    });
  };
  const metricLabel = () => spot.metric === 'ALL' ? 'Total' : label(spot.metric);
  const costCoverage = row => row.components
    ? `${Object.keys(row.components).length}/${row.modelCount} costs supplied${row.missing.length ? ` · Missing ${row.missing.map(label).join(', ')}; partial total` : ' · Complete total'}`
    : `${label(row.model)} cost`;
  const lookupInputs = new Map(), peopleInputs = new Map();
  const spotSelect = (key, title, items) => `<label>${title}<select data-cof-spot="${key}" aria-label="${title}">${options(items, spot[key])}</select></label>`;
  const compact = value => new Intl.NumberFormat('en-US', {notation: 'compact', maximumFractionDigits: 1}).format(value);
  const precise = value => {
    const parsed = number(value);
    if (parsed === null) return 'Unavailable';
    return parsed !== 0 && Math.abs(parsed) < 0.001 ? parsed.toExponential(3) : format(parsed);
  };
  const bufferKey = row => [String(row.route), Number(row.from), Number(row.to)];
  const assetId = row => JSON.stringify([...bufferKey(row), row.model]);
  const rankedSource = (metric = spot.metric, includeSample = true) => {
    if (metric === 'ALL') {
      const buffers = new Map(), invalid = new Set();
      let conflicts = 0;
      consequenceModels.forEach(model => {
        const sourceRows = rankedSource(model);
        conflicts += sourceRows.conflicts;
        sourceRows.rows.forEach(row => {
          const key = JSON.stringify(bufferKey(row));
          const buffer = buffers.get(key);
          if (!buffer) buffers.set(key, {...row, model:'ALL', modelCount:consequenceModels.length, components:{[model]:row.value}, lineage:[sourceLineage(row)], missing:[]});
          else {
            if (buffer.structures !== row.structures) invalid.add(key);
            buffer.components[model] = row.value;
            buffer.refs = [...new Set([...buffer.refs, ...row.refs])];
            buffer.sample = buffer.sample && row.sample;
            buffer.lineage.push(sourceLineage(row));
          }
        });
      });
      return {conflicts:conflicts + invalid.size, rows:[...buffers.entries()].filter(([key]) => !invalid.has(key)).map(([,row]) => ({
        ...row, value:Object.values(row.components).reduce((sum,value) => sum + value,0),
        missing:consequenceModels.filter(model => !(model in row.components))
      }))};
    }
    const sample = () => data.segment[spot.version].rows.filter(row => row.values[4] === metric && number(row.values[13]) !== null).map(row => ({
        route: row.values[1], from: row.values[2], to: row.values[3], model: row.values[4],
        value: number(row.values[13]), structures: number(row.values[6]), row, refs: [row.sourceRow], sample: true
    }));
    if (!['FATALITY','PROPERTY_DAMAGE'].includes(metric)) return {rows:sample(),conflicts:0};
    // Comparison rows repeat each version's segment across overlapping boundaries.
    const unique = new Map();
    const offset = spot.version === 0 ? 8 : 4;
    for (const row of data.comparison) {
      const v = row.values;
      if (v[3] !== metric || [v[0], v[offset], v[offset + 1]].some(value => value === 'NULL' || value == null)) continue;
      const record = {route: v[0], from: v[offset], to: v[offset + 1], model: v[3],
        value: number(v[offset + 3]), structures: number(v[offset + 2]), row, refs: [row.sourceRow], sample: false};
      const key = assetId(record), previous = unique.get(key);
      if (!previous) unique.set(key, record);
      else {
        previous.refs.push(row.sourceRow);
        if (previous.value !== record.value || previous.structures !== record.structures) previous.conflict = true;
      }
    }
    if (includeSample) for (const record of sample()) {
      const key = assetId(record), previous = unique.get(key);
      if (!previous || (!previous.conflict && previous.value === null && previous.structures === record.structures)) unique.set(key, record);
      else if (previous.value !== record.value || previous.structures !== record.structures) previous.conflict = true;
    }
    return {rows: [...unique.values()].filter(row => !row.conflict && row.value !== null), conflicts: [...unique.values()].filter(row => row.conflict).length};
  };
  const sourceLineage = row => `${row.sample ? data.segment[spot.version].label : 'CoF Comparison'} · source rows ${row.refs.join(', ')}`;
  const rankAssets = (group = spot.group, sourceRows = rankedSource()) => {
    let rows = sourceRows.rows.filter(inRange);
    if (group === 'route') {
      const routes = new Map();
      rows.forEach(row => {
        const previous = routes.get(row.route);
        if (!previous) routes.set(row.route, {...row, segmentCount: 1});
        else if (row.value > previous.value) routes.set(row.route, {...row, segmentCount: previous.segmentCount + 1});
        else previous.segmentCount++;
      });
      rows = [...routes.values()];
    }
    return {...sourceRows, rows: [...rows].sort((a, b) => b.value - a.value || String(a.route).localeCompare(String(b.route)) || Number(a.from) - Number(b.from))};
  };
  const activeAsset = () => {
    const rows = rankAssets().rows;
    return rows.find(row => assetId(row) === spot.asset) || rows[0] || null;
  };
  const assetName = row => row ? `Route ${row.route} · ${precise(row.from)}–${precise(row.to)}` : 'No source asset';
  const scenarioContext = () => {
    const asset = activeAsset();
    if (spot.scope === 'sample' || spot.metric === 'INJURY') {
      const rows = data.segment[spot.version].rows.filter(item => spot.metric === 'ALL' ? consequenceModels.includes(item.values[4]) : item.values[4] === spot.metric);
      const row = rows[0];
      return {name: `Workbook sample · Route ${row.values[1]} · ${precise(row.values[2])}–${precise(row.values[3])}`, id: `sample:${row.sourceRow}`,
        values: segmentOrder.map(index => rows.every(item => number(item.values[index]) !== null) ? rows.reduce((sum,item) => sum + number(item.values[index]),0) : null),
        row, refs:rows.map(item => item.sourceRow), sample: true, structures: number(row.values[6]), coverage:spot.metric === 'ALL' ? `${rows.length}/${consequenceModels.length} models supplied` : `${label(spot.metric)} cost`};
    }
    return {name: assetName(asset), id: asset ? assetId(asset) : 'none', values: scenarios.map((_, index) => index === 6 ? asset?.value ?? null : null),
      row: asset?.row, refs:asset?.refs || [], sample: false, structures: asset?.structures ?? null, coverage:asset ? costCoverage(asset) : 'Not supplied'};
  };
  const exportMenu = (key, spotCheck = false) => `<details class="lh-validation-chart-menu lh-cof-export-menu"><summary aria-label="Chart options">&#8942;</summary><div>${key === 'summary-routes' ? '' : `<button type="button" data-cof-image="${key}">Export chart as image</button>`}<button type="button" ${spotCheck ? 'data-cof-spot-export' : 'data-cof-export'}="${key}">Export ${key === 'summary-routes' ? 'routes' : 'chart'} as data</button></div></details>`;
  const spotCard = (title, controls, body, note, key, extra = '') => `<section class="lh-cof-card lh-cof-spot-card ${extra}"><header><strong>${title}</strong><div class="lh-cof-controls">${controls}${exportMenu(key, true)}</div></header>${body}${note ? `<p class="lh-cof-note">${note}</p>` : ''}</section>`;
  const summaryScenarios = [0,1,2,3,4,5,6,7].map(index => ({
    index: summaryOrder.indexOf(index), column: index + 1
  }));
  const summaryDrill = {scenario: '', model: '', asset: '', view: 'results'};
  const summaryComments = new Map(), summaryCommentDrafts = new Map();
  const summaryCommentKey = row => JSON.stringify([spot.version, summaryDrill.scenario, assetId(row)]);
  const hiddenSummaryModels = new Set();
  const visibleSummaryRows = () => data.summary.filter(row => !hiddenSummaryModels.has(row.values[0]));
  const summaryOverrides = {FATALITY: 122773088, INJURY: 24240940.53};
  const summaryPlot = {left: 270, right: 64, height: 460, initialWidth: 844};
  const isSummaryOverride = (row, column) => column === 7 && Object.hasOwn(summaryOverrides, row.values[0]);
  const summaryValue = (row, column) => isSummaryOverride(row, column) ? summaryOverrides[row.values[0]] : row.values[column];
  const summaryScenarioLabel = index => `Max ${scenarios[index][1].replace(' · ', ' ').replace(/\b\w/g, char => char.toUpperCase())}`;
  const summaryRouteRanking = () => {
    const scenarioIndex = scenarios.findIndex(([code]) => code === summaryDrill.scenario);
    const network = scenarioIndex === 6 && ['FATALITY','PROPERTY_DAMAGE'].includes(summaryDrill.model)
      ? rankedSource(summaryDrill.model,false) : {rows: [], conflicts: 0};
    const records = new Map(network.rows.map(row => [assetId(row), {...row, lineage: `Comparison rows ${row.refs.join(', ')}`}]));
    let conflicts = network.conflicts;
    for (const row of data.segment[spot.version].rows) {
      if (row.values[4] !== summaryDrill.model || number(row.values[segmentOrder[scenarioIndex]]) === null) continue;
      const record = {route: row.values[1], from: row.values[2], to: row.values[3], model: row.values[4],
        value: number(row.values[segmentOrder[scenarioIndex]]), structures: number(row.values[6]), row,
        refs: [row.sourceRow], sample: true, lineage: `${data.segment[spot.version].label} row ${row.sourceRow}`};
      const key = assetId(record), previous = records.get(key);
      if (!previous) records.set(key, record);
      else if (previous.value !== record.value || previous.structures !== record.structures) {
        previous.conflict = true;
        conflicts++;
      }
    }
    const rows = [...records.values()].filter(row => !row.conflict);
    return {...rankAssets('route', {rows, conflicts}), network: network.rows.length > 0};
  };
  const summaryDrillBody = (canComment, ranking, rows) => {
    const item = summaryScenarios.find(item => scenarios[item.index][0] === summaryDrill.scenario);
    const models = visibleSummaryRows(), max = Math.max(50000000,...models.map(row => number(summaryValue(row,item.column)) ?? 0))*1.12;
    const chart = `<div class="lh-cof-summary-impact-panel"><div class="lh-cof-plot"><svg viewBox="0 0 600 560" role="group" aria-label="${escape(summaryScenarioLabel(item.index))} by impact model">
        <desc>Independent impact-model maxima for the selected scenario. Select a model to rank routes with available source costs.</desc>
        ${[0,.25,.5,.75,1].map(t=>`<line x1="${170+t*340}" x2="${170+t*340}" y1="30" y2="500" stroke="#e4e5e6"/><text x="${170+t*340}" y="523" text-anchor="middle" font-size="12">${compact(max*t)}</text>`).join('')}
        ${models.map((row,index)=>{
          const value=number(summaryValue(row,item.column)), y=45+index*45, width=(value ?? 0)/max*340;
          const description=`${label(row.values[0])}: ${format(value,true)} · SA Summary row ${row.sourceRow}${isSummaryOverride(row,item.column)?' · Prototype override; original workbook unchanged':''}. Show available routes.`;
          return `<g data-cof-summary-impact="${escape(row.values[0])}" tabindex="0" role="button" aria-pressed="${summaryDrill.model===row.values[0]}" aria-label="${escape(description)}"><title>${escape(description)}</title><rect x="4" y="${y-8}" width="580" height="40" rx="4" fill="${summaryDrill.model===row.values[0]?'#edf5ff':'transparent'}"/><text x="158" y="${y+12}" text-anchor="end" font-size="12">${escape(label(row.values[0]))}</text><rect class="lh-cof-summary-impact-bar" x="170" y="${y}" width="${width}" height="22" fill="${impactColors[data.summary.indexOf(row)]}"/><text x="${178+width}" y="${y+15}" font-size="11">${value===null?'Not supplied':`${compact(value)}`}</text></g>`;
        }).join('')}
        <line data-cof-summary-reference="50000000" x1="${170+50000000/max*340}" x2="${170+50000000/max*340}" y1="30" y2="500" stroke="#d92536" stroke-width="2" stroke-dasharray="5 4" pointer-events="none"><title>50,000,000 RU reference</title></line>
        <text x="300" y="550" text-anchor="middle" font-size="12">${models.length?'Impact-model maximum (RU)':'No visible models; use the back arrow to restore legend selections'}</text></svg></div>${exportMenu('summary-models',true)}</div>`;
    const showComments = canComment && summaryDrill.view === 'comments';
    const routeButton = (row,index) => `<button type="button" data-cof-summary-route="${index}" aria-pressed="${assetId(row)===summaryDrill.asset}">${escape(row.route)}</button>`;
    const commentsTable = () => `<table aria-label="Route comments"><thead><tr><th scope="col">Route</th><th scope="col">Comments</th></tr></thead><tbody>${rows.map((row,index) => {
      const key = summaryCommentKey(row);
      return `<tr ${assetId(row)===summaryDrill.asset?'class="is-selected"':''}><td>${routeButton(row,index)}<div>${escape(precise(row.from))}&ndash;${escape(precise(row.to))}</div></td><td>
        ${(summaryComments.get(key) || []).map(note => `<div class="lh-validation-note-meta">${escape(note.user)} &middot; <time datetime="${escape(note.date)}">${escape(new Date(note.date).toLocaleString())}</time></div><p class="lh-validation-note-text">${escape(note.text)}</p>`).join('')}
        <form class="lh-cof-summary-comment-form" data-cof-summary-comment="${index}">
          <textarea name="comment" rows="2" maxlength="2000" required aria-label="Comment for route ${escape(row.route)}" placeholder="Enter comment">${escape(summaryCommentDrafts.get(key) || '')}</textarea>
          <button class="lh-button small" type="submit">Post</button>
        </form></td></tr>`;
    }).join('') || '<tr><td colspan="2">No routes available for this selection.</td></tr>'}</tbody></table>`;
    return `<div class="lh-cof-summary-detail-layout">${chart}<div class="lh-cof-summary-route-panel">${ranking.conflicts?`<p class="lh-cof-note" role="status">${ranking.conflicts} conflicting segment records excluded.</p>`:''}
      <div class="lh-cof-summary-route-layout">${canComment ? '' : '<strong class="lh-cof-summary-review">Results</strong>'}<div class="lh-cof-summary-table">${showComments ? commentsTable() : `<table aria-label="Route results"><thead><tr><th>Rank</th><th>Route</th><th>From measure</th><th>To measure</th><th>Structures</th><th>Segment cost (RU)</th><th>Source</th></tr></thead><tbody>${rows.map((row,index)=>`<tr data-cof-summary-row="${index}" ${assetId(row)===summaryDrill.asset?'class="is-selected"':''}><td>${index+1}</td><td>${routeButton(row,index)}</td><td>${escape(precise(row.from))}</td><td>${escape(precise(row.to))}</td><td>${format(row.structures)}</td><td>${format(row.value,true)}</td><td>${escape(row.lineage)}</td></tr>`).join('') || '<tr><td colspan="7">No route costs supplied for this selection.</td></tr>'}</tbody></table>`}</div></div>
      </div></div>`;
  };
  const scenarioSummaryChart = canComment => {
    if (summaryDrill.scenario) {
      const ranking = summaryRouteRanking(), rows = ranking.rows.slice(0,20);
      const count = canComment ? rows.reduce((total,row) => total + (summaryComments.get(summaryCommentKey(row))?.length ?? 0),0) : 0;
      const reviewTabs = canComment ? `<div class="lh-validation-period-tabs lh-validation-review-tabs" role="group" aria-label="Scenario table view">
        <button type="button" data-cof-summary-view="results" aria-pressed="${summaryDrill.view === 'results'}">Results</button>
        <button type="button" data-cof-summary-view="comments" aria-pressed="${summaryDrill.view === 'comments'}" aria-label="Comments (${count} ${count === 1 ? 'comment' : 'comments'})">Comments<span class="lh-validation-comment-count" aria-hidden="true">${count}</span></button>
      </div>` : '';
      return spotCard(`<button type="button" class="lh-validation-drill-back" data-cof-summary-back aria-label="Back to scenario overview" title="Back to scenario overview"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button>Scenario Analysis Summary &middot; ${escape(summaryScenarioLabel(scenarios.findIndex(([code])=>code===summaryDrill.scenario)))}`,
        reviewTabs,summaryDrillBody(canComment,ranking,rows),'',
        'summary-routes','lh-cof-spot-wide lh-cof-summary-card');
    }
    const series = summaryScenarios;
    const visibleRows = visibleSummaryRows();
    const totals = series.map(item => visibleRows.reduce((sum,row) => sum + (number(summaryValue(row,item.column)) ?? 0),0));
    const reference = 50000000, max = Math.max(reference, ...totals) * 1.12;
    const {left,right,height,initialWidth} = summaryPlot, plotWidth = initialWidth - left - right;
    const step = 368 / series.length, barHeight = Math.min(24, step * .55);
    const xAt = (fraction, offset = 0, line = false) => {
      const x = left + fraction * plotWidth + offset;
      return `data-cof-summary-x="${fraction}"${offset ? ` data-cof-summary-offset="${offset}"` : ''} ${line ? `x1="${x}" x2="${x}"` : `x="${x}"`}`;
    };
    const body = `<div class="lh-cof-plot lh-cof-route-plot lh-cof-summary-overview-plot"><svg viewBox="0 0 ${initialWidth} ${height}" role="group" aria-label="Scenario Analysis Summary stacked by impact model"><desc>Horizontal scenario bars; stacks sum independent workbook maxima, not same-segment or route totals. Missing values are excluded, not zero. One red vertical reference line marks 50,000,000 RU.</desc>
      ${[0,.25,.5,.75,1].map(t => `<line ${xAt(t,0,true)} y1="24" y2="410" stroke="#e4e5e6"/><text ${xAt(t)} y="430" text-anchor="middle" font-size="14">${compact(max * t)}</text>`).join('')}
      ${series.map((item, scenarioIndex) => {
        const y = 30 + (scenarioIndex + .5) * step, code = scenarios[item.index][0];
        let start = 0;
        const scenarioLabel = escape(summaryScenarioLabel(item.index));
        return `<g data-cof-summary-stack="${code}" tabindex="0" role="button" aria-label="${scenarioLabel}${visibleRows.length ? `, ${escape(format(totals[scenarioIndex],true))}` : ''}. Show consequences."><rect class="lh-cof-summary-stack-hit" y="${y-step/2}" width="100%" height="${step}" rx="4" fill="transparent"/><text x="${left-12}" y="${y+5}" text-anchor="end" font-size="14"><title>${scenarioLabel}</title>${scenarioLabel}</text>${data.summary.map((row, modelIndex) => {
          if (hiddenSummaryModels.has(row.values[0])) return '';
          const value = number(summaryValue(row,item.column)), width = (value ?? 0) / max, x = start;
          start += width;
          const description = `${label(row.values[0])} · ${summaryScenarioLabel(item.index)} (${code}): ${value === null ? 'Not supplied' : format(value,true)} · SA Summary row ${row.sourceRow}${isSummaryOverride(row,item.column) ? ' · Prototype override; original workbook unchanged' : ''}`;
          return `<g data-cof-summary-model="${escape(row.values[0])}" data-cof-summary-scenario="${code}" data-cof-summary-value="${value ?? ''}"><title>${escape(description)}</title>${value === null ? '' : `<rect ${xAt(x)} y="${y-barHeight/2}" data-cof-summary-width="${width}" width="${width*plotWidth}" height="${barHeight}" fill="${impactColors[modelIndex]}" stroke="#fff" stroke-width=".5"/>`}</g>`;
        }).join('')}<text ${xAt(start,8)} y="${y+5}" font-size="14">${visibleRows.length ? `${compact(totals[scenarioIndex])}` : '—'}</text></g>`;
      }).join('')}
      <line data-cof-summary-reference="50000000" ${xAt(reference / max,0,true)} y1="24" y2="410" stroke="#d92536" stroke-width="2" stroke-dasharray="5 4" pointer-events="none"><title>50,000,000 RU reference</title></line><text ${xAt(reference / max)} y="16" text-anchor="end" fill="#d92536" font-size="12">50,000,000 RU</text>
      <text ${xAt(.5)} y="454" text-anchor="middle" font-size="14">${visibleRows.length ? 'Sum of impact-model maxima (RU)' : 'Select an impact model in the legend to display values'}</text></svg></div><div class="lh-cof-legend lh-validation-chart-legend" role="group" aria-label="Impact models">${data.summary.map((row,index) => `<button type="button" data-cof-summary-legend="${escape(row.values[0])}" aria-pressed="${!hiddenSummaryModels.has(row.values[0])}" title="Toggle ${escape(label(row.values[0]))}"><i style="background:${impactColors[index]}" aria-hidden="true"></i><span>${escape(label(row.values[0]))}</span></button>`).join('')}</div>`;
    return spotCard('Scenario Analysis Summary', '', body,
      '', 'sa-summary', 'lh-cof-spot-wide lh-cof-summary-card');
  };
  const neighborhoodSeed = asset => [...JSON.stringify(bufferKey(asset))].reduce((hash,char) =>
    Math.imul(hash ^ char.charCodeAt(0),16777619) >>> 0,2166136261);
  const streetScene = seed => {
    const east = seed % 2 === 0;
    const hospitalX = east ? 610 : 75;
    const parkX = east ? 78 : 615;
    const cross = 340 + (seed >>> 4)%120;
    const parkRoad = east ? `M${parkX+110} 355H800` : `M0 355H${parkX}`;
    const streets = `M0 91H800 M0 ${184 + seed%19}H800 ${parkRoad} M235 0V440 M${cross} 0V440 M562 0V440 M0 300H235 M562 301H800`;
    const blocks = Array.from({length:100},(_,i) => {
      const x = 26 + (i % 20)*39 + ((seed >>> (i % 16))%9);
      const y = [32,123,253,325,383][Math.floor(i/20)] + (i*13 + seed)%13;
      if ([235,cross,562].some(road => Math.abs(x+8-road)<17) || (y<170 && x+20>hospitalX && x<hospitalX+128) || (y>300 && x+20>parkX && x<parkX+110)) return '';
      return `<rect x="${x}" y="${y}" width="${12+(i+seed)%11}" height="${10+(i*3+seed)%12}" rx="2"/>`;
    }).join('');
    const district = ['Maple','Cedar','Willow','Birch','Elm','Oak','Spruce','Alder'][seed % 8];
    return `<g aria-hidden="true" data-cof-street-scene="${seed}">
      <rect width="800" height="440" fill="#e9e9df"/>
      <rect x="${parkX}" y="309" width="110" height="117" rx="8" fill="#b9dcb6"/>
      <path d="M${parkX+12} 404q38-115 84-68 M${parkX+16} 340l78 56" fill="none" stroke="#f4f4e3" stroke-width="4"/>
      <rect x="${hospitalX}" y="108" width="128" height="72" rx="8" fill="#eadce3"/>
      <rect x="${hospitalX+17}" y="119" width="94" height="33" rx="4" fill="#d2afbd" stroke="#fff"/>
      <g fill="#c6c6bd" stroke="#aaa99e" stroke-width=".65">${blocks}</g>
      <path d="${streets}" fill="none" stroke="#c3c4b8" stroke-width="20"/>
      <path d="${streets}" fill="none" stroke="#fffdf8" stroke-width="17"/>
      <g font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#4a5554" text-anchor="middle">
        <text x="400" y="95">${district} Avenue</text><text x="400" y="359">Parkside Drive</text>
        <text x="${parkX+55}" y="400">${district} Park</text>
        <text x="${hospitalX+64}" y="171" fill="#70384b">&#10010; Community Hospital</text>
        <text x="400" y="398">Residential district</text>
      </g></g>`;
  };
  const renderMap = (view = bufferView) => {
    const asset = (summaryDrill.asset && summaryRouteRanking().rows.slice(0,20).find(row => assetId(row) === summaryDrill.asset)) || activeAsset();
    const header = `<header><strong><button class="lh-validation-drill-back" type="button" data-cof-map-close aria-label="Hide map" title="Hide map"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button>Segment &amp; buffer map</strong>${asset ? '<button class="lh-validation-drill-back" type="button" data-cof-map-popout aria-label="Open map in a new window" title="Open map in a new window"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9m7-1v6H5V7h6"/></svg></button>' : ''}</header>`;
    if (!asset) return `<section class="lh-cof-card lh-cof-buffer-map" aria-label="Segment buffer map">${header}<p class="lh-cof-note">No matching segments.</p></section>`;
    const count = asset.structures, seed = neighborhoodSeed(asset);
    const start = 170 + (seed >>> 8)%82, end = 548 + (seed >>> 16)%78;
    const columns = Math.max(1, Math.ceil(Math.sqrt((count || 0) * 2)));
    const rows = Math.max(1, Math.ceil((count || 0) / columns));
    const size = Math.min(12, 340 / columns, 150 / rows);
    const footprints = Array.from({length: count || 0}, (_, index) => {
      const jitter = Math.imul(seed ^ (index+1),2654435761) >>> 0;
      const x = start + (index % columns + .32 + (jitter % 11)/30) * (end-start) / columns;
      const y = 131 + (Math.floor(index / columns) + .33 + ((jitter >>> 8)%11)/30) * 178 / rows;
      const type = structureTypeFor(asset,index) ?? (index === 0 ? 'Residential'
        : index < demoStructureTypes.length ? demoStructureTypes[(index + seed%4 - 1)%4 + 1]
        : jitter % 10 < 6 ? 'Residential' : demoStructureTypes[1 + (jitter >>> 12)%4]);
      return `<rect data-cof-buffer-structure data-cof-structure-type="${escape(type)}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" rx="1" fill="${structureColor(type)}" stroke="#fff" stroke-width=".6"><title>${escape(type)} structure ${index + 1}; illustrative location</title></rect>`;
    }).join('');
    return `<section class="lh-cof-card lh-cof-buffer-map" aria-label="Selected segment buffer map">${header}
      <div class="lh-cof-satellite-map" aria-label="Illustrative street map">
        <div class="lh-cof-satellite-scene" style="transform:scale(${view.zoom})">
          <svg viewBox="0 0 800 440" preserveAspectRatio="none" role="img" aria-label="${escape(`${assetName(asset)}; ${format(count)} associated structures at illustrative positions`)}"><title>Illustrative segment overlays; demo location, not the asset's geographic location</title>
            ${streetScene(seed)}
            <g data-cof-buffer-layer="buffer" ${view.buffer ? '' : 'hidden'}><rect data-cof-scatter-buffer x="${start-100}" y="110" width="${end-start+200}" height="220" rx="110" fill="#57c6cc" fill-opacity=".22" stroke="#33969d" stroke-width="2" stroke-dasharray="7 4"/></g>
            <g data-cof-buffer-layer="pipeline" ${view.pipeline ? '' : 'hidden'}><path d="M0 220H800" fill="none" stroke="#427ec3" stroke-width="3"/><path data-cof-scatter-segment d="M${start} 220H${end}" stroke="#f343ae" stroke-width="5" stroke-linecap="round"/><circle cx="${start}" cy="220" r="5" fill="#fff" stroke="#a53175"/><circle cx="${end}" cy="220" r="5" fill="#fff" stroke="#a53175"/></g>
            <g data-cof-buffer-layer="structures" ${view.structures ? '' : 'hidden'}>${footprints}</g>
          </svg>
        </div>
        <div class="lh-cof-satellite-zoom" aria-label="Map zoom"><button type="button" data-cof-buffer-zoom="in" aria-label="Zoom in street map" ${view.zoom >= 3 ? 'disabled' : ''}>+</button><button type="button" data-cof-buffer-zoom="out" aria-label="Zoom out street map" ${view.zoom <= 1 ? 'disabled' : ''}>&minus;</button></div>
        <div class="lh-cof-satellite-menus">
          <details data-cof-map-menu="legend"><summary aria-label="Map legend" title="Legend">&#9776;</summary><div class="lh-cof-map-popover lh-cof-buffer-legend"><strong>Legend</strong><div class="lh-cof-map-legend"><span><i style="background:#f343ae"></i>Selected segment<b data-cof-legend-value="segment" title="Source measure range; units unconfirmed">${escape(precise(asset.from))}&ndash;${escape(precise(asset.to))}</b></span><span><i style="background:#57c6cc"></i>Buffer zone<b data-cof-legend-value="buffer" title="Buffer distance is not supplied in the workbook">Not supplied</b></span></div><div class="lh-cof-map-legend" data-cof-structure-legend="${format(count)}"></div></div></details>
          <details data-cof-map-menu="layers"><summary aria-label="Map layers" title="Layers">&#9633;</summary><div class="lh-cof-map-popover"><strong>Layers</strong>${[['pipeline','Pipeline'],['buffer','Buffer zone'],['structures','Structures']].map(([key,title]) => `<label><input type="checkbox" data-cof-buffer-layer-toggle="${key}" ${view[key] ? 'checked' : ''}>${title}</label>`).join('')}</div></details>
        </div>
        <div class="lh-cof-satellite-credit"><span>Illustrative neighborhood</span></div>
      </div>
      ${count === null ? '<p class="lh-cof-note">Structure count not supplied; no footprints inferred.</p>' : ''}
      </section>`;
  };
  const structureCheck = () => {
    const rows = rankAssets().rows, selected = activeAsset();
    const points = rows.filter(row => row.structures !== null), maxX = Math.max(1, ...points.map(row => row.structures)), maxY = Math.max(1, ...points.map(row => row.value));
    const dots = points.map(row => {
      const x = 70 + row.structures / maxX * 470, y = 266 - row.value / maxY * 230;
      const tooltip = `${assetName(row)}\n${metricLabel()}\nStructures associated with buffer: ${format(row.structures)}\n${spot.metric === 'ALL' ? row.missing.length ? 'Available total cost' : 'Total cost' : `${label(spot.metric)} cost`}: ${format(row.value, true)} (RI)\n${costCoverage(row)}${row.components ? `\n${consequenceModels.map(model => `${label(model)}: ${model in row.components ? format(row.components[model],true) : 'Not supplied'}`).join('\n')}` : ''}\n${[...new Set(row.lineage || [sourceLineage(row)])].join('\n')}`;
      return `<g role="button" tabindex="${selected && assetId(row) === assetId(selected) ? 0 : -1}" data-cof-point="${escape(assetId(row))}" data-cof-point-tooltip="${escape(tooltip)}" aria-label="${escape(`Review ${assetName(row)} · ${row.structures} structures · ${format(row.value, true)}`)}" aria-pressed="${selected && assetId(row) === assetId(selected)}"><circle data-cof-y="${row.value / maxY}" cx="${x}" cy="${y}" r="${selected && assetId(row) === assetId(selected) ? 7 : 3.5}" fill="${selected && assetId(row) === assetId(selected) ? '#1f355e' : '#51b0b0'}" fill-opacity=".7"/></g>`;
    }).join('');
    const chart = `<div class="lh-cof-plot"><svg viewBox="0 0 620 330" role="group" aria-label="Buffer-associated structure count versus consequence cost"><desc>One point per source segment buffer. Associated structure count on X; ${spot.metric === 'ALL' ? 'sum of available RI consequence values' : `${label(spot.metric)} RI cost`} in RU on Y. Missing costs are not zero; partial totals are identified in tooltips. Buffer geometry and distances are not supplied. Select a point to review an asset. Use arrow keys, Home or End to move between points.</desc>
      ${[0, .5, 1].map(t => `<line data-cof-y="${t}" x1="70" x2="540" y1="${266 - t * 230}" y2="${266 - t * 230}" stroke="#e4e5e6"/><text data-cof-y="${t}" x="60" y="${270 - t * 230}" text-anchor="end" font-size="12">${compact(maxY * t)}</text><text data-cof-x-tick x="${70 + t * 470}" y="286" text-anchor="middle" font-size="12">${format(maxX * t)}</text>`).join('')}
      ${dots}<text data-cof-x-label x="300" y="316" text-anchor="middle" font-size="12">Structures associated with buffer</text><text data-cof-y-label x="16" y="154" transform="rotate(-90 16 154)" text-anchor="middle" font-size="12">${spot.metric === 'ALL' ? 'Available total cost (RU)' : `${label(spot.metric)} cost (RU)`}</text></svg></div>`;
    const title = 'Structure Data Overview';
    return spotCard(title,
      spotSelect('metric', 'Consequence', [['ALL', 'Total'], ...consequenceModels.map(model => [model,label(model)])]),
      `${points.length ? chart : '<p class="lh-cof-note">No segment results match this selection.</p>'}<div class="lh-cof-point-tooltip" id="lh-cof-point-tooltip" role="tooltip" hidden></div>`, '', 'structures', 'lh-cof-spot-wide lh-cof-scatter-card');
  };
  const assetScenarios = () => {
    const context = scenarioContext();
    const values = scenarios.map(([code, name], index) => ({code, name, value: context.values[index], source: context.row ? source('CoF Comparison', context.row.sourceRow) : 'Unavailable'}));
    return spotCard('2. Scenario spot-check',
      spotSelect('scope', 'Review', [['asset', 'Selected ranked asset'], ['sample', 'Full-scenario workbook sample']]),
      `<div class="lh-cof-spot-context"><strong>${escape(context.name)} · ${escape(metricLabel())}</strong><span>${escape(data.segment[spot.version].label)} · ${format(context.structures)} structures · ${escape(context.coverage)}</span></div>${verticalBars(values, 'Selected asset consequence by scenario')}
      <div class="lh-cof-scenario-values">${values.map(row => `<span><b>${row.code}</b><span title="${escape(String(row.value ?? 'Not supplied'))}">${row.value === null ? 'Not supplied' : `${precise(row.value)} RU`}</span></span>`).join('')}</div>`,
      context.sample ? 'All eight scenarios are supplied for this sample segment only. The sample is separate from network rankings; do not extend its scenario profile to other routes.'
        : 'Only RI is supplied for ranked assets. Missing scenarios are not zero. Use the full-scenario sample to explore the interaction; full top-route scenario results are still needed.', 'scenarios', 'lh-cof-spot-wide');
  };
  const lookupKey = index => `${spot.version}:${spot.lookup}:${index}`;
  const inputNumber = value => value === undefined || value.trim() === '' ? null : number(value);
  const lookupCheck = index => {
    const row = data.segment[spot.version].rows.find(item => item.values[4] === spot.lookup);
    const actual = number(row.values[segmentOrder[index]]), raw = lookupInputs.get(lookupKey(index)), expected = inputNumber(raw);
    const status = raw !== undefined && raw.trim() !== '' && (expected === null || expected < 0) ? 'Invalid reference'
      : expected === null ? 'Needs lookup' : actual === null ? 'Missing result' : actual === expected ? 'Matches entered lookup' : 'Review difference';
    return {actual, expected, raw, row, status};
  };
  const lookupChart = () => {
    const checks = scenarios.map((_, index) => lookupCheck(index));
    const max = Math.max(1, ...checks.flatMap(check => [check.actual ?? 0, check.expected ?? 0]));
    const body = `<p class="lh-cof-evidence-gap">Lookup tables and rule keys are not in this extraction. Enter verified RU values for this sample's applicable rules; no workbook maximum is used as a lookup.</p>
      <div class="lh-cof-spot-context"><strong>Workbook sample · Route 2026 · ${escape(data.segment[spot.version].label)}</strong><span>Exact equality to entered reference only; not an automated rule validation. Values stay in this session.</span></div>
      <div class="lh-cof-lookup-rows">${checks.map((check, index) => `<div data-cof-lookup-row="${index}"><b>${scenarios[index][0]}</b><span class="lh-cof-lookup-track" role="img" aria-label="${escape(`${scenarios[index][0]} result ${format(check.actual, true)}; reference ${check.expected === null ? 'not supplied' : format(check.expected, true)}`)}"><i style="width:${(check.actual ?? 0) / max * 100}%"></i>${check.expected !== null && check.expected >= 0 ? `<em style="left:${check.expected / max * 100}%"></em>` : ''}</span><span title="${escape(String(check.actual))}">${format(check.actual, true)}</span>
      <label class="lh-cof-lookup-input"><span class="lh-cof-sr-only">${scenarios[index][0]} verified lookup RU</span><input type="number" min="0" step="any" data-cof-lookup="${index}" aria-label="${scenarios[index][0]} verified lookup RU" placeholder="Lookup RU" value="${escape(check.raw ?? '')}"></label>
      <span class="lh-cof-check-status" data-status="${check.status === 'Matches entered lookup' ? 'match' : 'pending'}">${check.status}</span></div>`).join('')}</div><div class="lh-cof-legend"><span><i style="background:#51b0b0"></i>Sample result (RU)</span><span>│ Entered lookup (RU)</span></div>`;
    return spotCard('3. Lookup-table alignment',
      spotSelect('lookup', 'Impact model', [['REPAIR', 'Repair'], ['RESPONSE', 'Response'], ['REGULATORY_PENALTY', 'Regulatory penalty'], ['COMMODITY_LOSS', 'Commodity loss'], ['CORPORATE_IMAGE', 'Corporate image'], ['ENVIRONMENTAL_IMPACT', 'Environmental impact'], ['SERVICE_DISRUPTION', 'Service disruption']]) +
      `<button class="lh-button small" type="button" data-cof-clear="lookup">Clear entered lookups</button>`, body,
      `CoF Comparison · row ${checks[0].row.sourceRow}. Blue marks are entered references, not source data. Rule selection, units and applicability must be verified by the reviewer.`, 'lookup', 'lh-cof-spot-wide');
  };
  const peopleKey = index => `${spot.version}:${scenarioContext().id}:${spot.people}:${index}`;
  const peopleCheck = index => {
    const entry = peopleInputs.get(peopleKey(index)) || {};
    const actual = inputNumber(entry.actual), min = inputNumber(entry.min), max = inputNumber(entry.max);
    const invalid = Object.values(entry).some(raw => raw.trim() !== '' && (inputNumber(raw) === null || inputNumber(raw) < 0)) || (min !== null && max !== null && min > max);
    return {entry, actual, min, max, status: invalid ? 'Invalid input / limits' : min === null || max === null ? 'Needs verified limits'
      : actual === null ? 'Needs people result' : actual >= min && actual <= max ? 'Within entered limits' : 'Outside entered limits'};
  };
  const boundsChart = () => {
    const sourceRow = data[spot.people], context = scenarioContext(), checks = scenarios.map((_, index) => peopleCheck(index));
    const plot = `<div class="lh-cof-plot"><svg viewBox="0 0 820 368" role="img" aria-label="People results against scenario-specific bounds"><desc>Each scenario has its own linear scale. Gray lines show workbook extracted ranges, not acceptance limits. Blue lines show reviewer-entered limits. Dots are entered people results, not dollar conversions.</desc>
      ${checks.map((check, index) => {
        const low = number(sourceRow.values[index * 2]), high = number(sourceRow.values[index * 2 + 1]);
        const max = Math.max(high ?? 0, check.actual ?? 0, check.max ?? 0, check.min ?? 0, 0.001), x = value => 85 + Math.max(0, value) / max * 460, y = 30 + index * 41;
        return `<g><text x="20" y="${y + 4}" font-size="12">${scenarios[index][0]}</text><line x1="85" x2="545" y1="${y}" y2="${y}" stroke="#e4e5e6"/>
          ${low !== null && high !== null ? `<line x1="${x(low)}" x2="${x(high)}" y1="${y}" y2="${y}" stroke="#a7a9ac" stroke-width="8"><title>Extracted range ${precise(low)}–${precise(high)} people; not configured limits</title></line>` : ''}
          ${check.min !== null && check.max !== null && check.min >= 0 && check.min <= check.max ? `<line x1="${x(check.min)}" x2="${x(check.max)}" y1="${y - 7}" y2="${y - 7}" stroke="#427ec3" stroke-width="4"/>` : ''}
          ${check.actual !== null && check.actual >= 0 ? `<circle cx="${x(check.actual)}" cy="${y}" r="5" fill="${check.status === 'Outside entered limits' ? '#b34336' : '#1f355e'}"><title>${precise(check.actual)} people · ${check.status}</title></circle>` : ''}
          <text x="565" y="${y + 4}" font-size="12">${escape(`${precise(low)}–${precise(high)} people`)}</text></g>`;
      }).join('')}<text x="85" y="362" font-size="12">Per-scenario scale · gray: extracted range · blue: entered limits · dot: entered result</text></svg></div>`;
    const inputs = `<div class="lh-cof-bounds-inputs">${checks.map((check, index) => `<fieldset><legend>${scenarios[index][0]} <span class="lh-cof-check-status">${check.status}</span></legend>${[['actual', 'People result'], ['min', 'Verified minimum'], ['max', 'Verified maximum']].map(([key, title]) => `<label>${title}<input type="number" min="0" step="any" data-cof-people="${index}:${key}" aria-label="${scenarios[index][0]} ${title}" placeholder="Not supplied" value="${escape(check.entry[key] ?? '')}"></label>`).join('')}</fieldset>`).join('')}</div>`;
    return spotCard('4. Fatality & injury bounds',
      spotSelect('people', 'Measure', [['fatalities', 'Fatalities'], ['injuries', 'Injuries']]) + `<button class="lh-button small" type="button" data-cof-clear="people">Clear entered results & limits</button>`,
      `<p class="lh-cof-evidence-gap">Segment people results and configured acceptance limits are not supplied. Workbook ranges are extracted extrema, not proof of passing a defined bound. No cost-to-people conversion is assumed.</p><div class="lh-cof-spot-context"><strong>${escape(context.name)} · ${escape(data.segment[spot.version].label)}</strong><span>Enter verified results and limits for this asset/scenario. Inclusive checks; fractional people are allowed. Session only.</span></div>${plot}<details class="lh-cof-entry-panel" data-cof-disclosure="bounds"><summary>Enter people results &amp; verified limits</summary>${inputs}</details>`,
      `${label(spot.people)} · row ${sourceRow.sourceRow} supplies the gray ranges only. Entries are isolated by version, asset, measure and scenario. A range match is a spot check, not model approval.`, 'bounds', 'lh-cof-spot-wide');
  };
  const spotMarkup = canComment => {
    return `<section class="lh-cof-spot-checks" aria-label="CoF spot-check workbench">
      <div class="lh-cof-spot-grid"><div class="lh-cof-card lh-cof-structure-layout">${structureCheck()}</div>${scenarioSummaryChart(canComment)}</div></section>`;
  };
  const selectedRecord = () => {
    const rows = filtered();
    return rows.find(row => row.sourceRow === state.selectedRow) || rows[0] || null;
  };
  const verticalBars = (values, title, selectable = false) => {
    const width = 940, height = 460, left = 78, top = 24, bottom = 376, plotWidth = width - left - 24;
    const max = Math.max(0, ...values.map(row => number(row.value) ?? 0));
    const step = plotWidth / values.length, barWidth = Math.min(42, step * 0.62);
    return `<div class="lh-cof-plot lh-cof-vertical"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(title)}"><desc>RU, zero baseline. Independent scenario consequences, not additive or annualized totals.${selectable ? ' Select a scenario below to review its impact models.' : ''}</desc>
      ${[0, 0.25, 0.5, 0.75, 1].map(tick => {
        const y = bottom - (bottom - top) * tick;
        return `<line x1="${left}" x2="${width - 24}" y1="${y}" y2="${y}" stroke="#d1d3d4"/><text x="${left - 10}" y="${y + 4}" text-anchor="end" font-size="12" fill="#58595b">${max ? new Intl.NumberFormat('en-US', {notation: 'compact', maximumFractionDigits: 1}).format(max * tick) : '0'}</text>`;
      }).join('')}
      <text x="16" y="200" transform="rotate(-90 16 200)" text-anchor="middle" font-size="12" fill="#58595b">RU</text>
      ${values.map((row, index) => {
        const value = number(row.value), x = left + step * (index + 0.5), barHeight = max && value !== null ? value / max * (bottom - top) : 0;
        return `<g ${selectable ? `data-cof-scenario="${index}" style="cursor:pointer"` : ''}>${selectable ? `<rect x="${left + step * index}" y="${top}" width="${step}" height="${bottom - top}" fill="${state.detail && index === state.scenario ? '#f2f3f4' : 'transparent'}"/>` : ''}
          ${value === null ? `<text x="${x}" y="${bottom - 12}" text-anchor="middle" font-size="11">Unavailable</text>` : `<rect x="${x - barWidth / 2}" y="${bottom - barHeight}" width="${barWidth}" height="${barHeight}" fill="${selectable && index === state.scenario ? '#1F355E' : '#51B0B0'}" data-cof-value="${value}"><title>${escape(`${row.name}: ${format(row.value, true)} · ${row.source}`)}</title></rect>`}
          <text x="${x}" y="${bottom + 22}" text-anchor="middle" font-size="12" fill="#58595b">${escape(row.code)}</text></g>`;
      }).join('')}</svg></div>${selectable ? `<div class="lh-cof-scenario-actions" aria-label="Review consequence scenario">${scenarios.map(([code, name], index) => `<button class="lh-button small ${state.detail && state.scenario === index ? 'primary' : ''}" type="button" data-cof-scenario="${index}" aria-label="Review ${name}" aria-pressed="${state.detail && state.scenario === index}">${code}</button>`).join('')}</div>` : ''}`;
  };
  const bars = (values, series, currency, title) => {
    const max = Math.max(0, ...values.flatMap(row => row.values.map(value => number(value) ?? 0)));
    const width = 620, left = 72, plot = 440, height = values.length * 58 + 54;
    return `<div class="lh-cof-plot"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(title)}"><desc>Grouped comparisons, not additive totals. ${currency ? 'RU' : 'People'}; unavailable values are not plotted. Scale starts at zero.</desc>
      ${[0, 0.25, 0.5, 0.75, 1].map(tick => `<line x1="${left + plot * tick}" x2="${left + plot * tick}" y1="8" y2="${height - 36}" stroke="#e4e5e6"/><text x="${left + plot * tick}" y="${height - 16}" text-anchor="middle" font-size="11" fill="#1f355e">${max ? new Intl.NumberFormat('en-US', {notation: 'compact', maximumFractionDigits: 1}).format(max * tick) : '0'}</text>`).join('')}
      ${values.map((row, index) => `<text x="${left - 10}" y="${index * 58 + 29}" text-anchor="end" font-size="12" fill="#1f355e">${escape(row.code)}<title>${escape(row.name)}</title></text>${row.values.map((value, seriesIndex) => {
        const parsed = number(value), y = index * 58 + 12 + seriesIndex * 18;
        return parsed === null ? `<text x="${left + 4}" y="${y + 12}" font-size="11">Unavailable</text>` : `<rect x="${left}" y="${y}" width="${max ? parsed / max * plot : 0}" height="14" rx="1" fill="${['#51B0B0', '#82ACFF'][seriesIndex]}"><title>${escape(`${row.name} · ${series[seriesIndex]}: ${format(value, currency)} · ${row.source}`)}</title></rect><text x="${left + (max ? parsed / max * plot : 0) + 4}" y="${y + 11}" font-size="10" fill="#1f355e">${escape(new Intl.NumberFormat('en-US', {notation: 'compact', maximumFractionDigits: 2}).format(parsed))}</text>`;
      }).join('')}`).join('')}
    </svg></div><div class="lh-cof-legend">${series.map((name, index) => `<span><i style="background:${['#51B0B0', '#82ACFF'][index]}"></i>${escape(name)}</span>`).join('')}<span>${currency ? 'RU' : 'people'}</span></div>`;
  };
  const chart = (title, controls, plot, note, exportKey, className = '') => `<figure class="lh-cof-card ${className}"><figcaption><strong>${title}</strong><div class="lh-cof-controls">${controls}${exportMenu(exportKey)}</div></figcaption>${plot}<p class="lh-cof-note">${note}</p></figure>`;
  const summaryChart = () => {
    const row = data.summary.find(item => item.values[0] === state.impact);
    const values = scenarios.map(([code, name], index) => ({code, name, value: row.values[summaryOrder[index] + 1], source: source('SA Summary', row.sourceRow)}));
    const review = state.detail ? `<section class="lh-cof-scenario-review" aria-label="Scenario impact review"><header><strong>${escape(scenarios[state.scenario][1])}</strong><button class="lh-button small" type="button" data-cof-scenario-back>Back to overview</button></header><div class="lh-cof-table-scroll"><table><thead><tr><th scope="col">Impact model</th><th scope="col">Maximum (RU)</th><th scope="col">Source</th></tr></thead><tbody>${data.summary.map(item => `<tr class="${item.values[0] === state.impact ? 'is-selected' : ''}"><td><button type="button" data-cof-impact="${escape(item.values[0])}">${escape(label(item.values[0]))}</button></td><td>${format(item.values[summaryOrder[state.scenario] + 1], true)}</td><td>SA Summary · row ${item.sourceRow}</td></tr>`).join('')}</tbody></table></div></section>` : '';
    return chart(state.detail ? `${scenarios[state.scenario][0]} · Scenario review` : 'Consequence comparison',
      selector('impact', 'Impact model', data.summary.map(item => [item.values[0], label(item.values[0])]), state.impact),
      `<div class="lh-cof-scenario-layout ${state.detail ? 'is-detail' : ''}"><div>${verticalBars(values, 'Maximum consequence by scenario', true)}</div>${review}</div>`,
      `SA Summary · row ${row.sourceRow}. Worksheet maxima are independent scenarios, not a combined or annualized consequence. Select a scenario to review all impact models.`, 'summary', 'lh-cof-main-chart');
  };
  const peopleChart = () => {
    const row = data[state.people];
    const values = scenarios.map(([code, name], index) => ({code, name, values: [row.values[index * 2], row.values[index * 2 + 1]], source: source(label(state.people), row.sourceRow)}));
    return chart('Human consequence bounds',
      selector('people', 'Measure', [['fatalities', 'Fatalities'], ['injuries', 'Injuries']], state.people),
      bars(values, ['Minimum', 'Maximum'], false, 'Human consequence minimum and maximum'),
      `${label(state.people)} · row ${row.sourceRow}. Fractional values are retained from the workbook; these are scenario outcomes, not annual failure frequencies.`, 'people');
  };
  const segmentChart = () => {
    const values = data.summary.map(item => {
      const impact = item.values[0];
      return {code: impact === 'PROPERTY_DAMAGE' ? 'Property' : label(impact).split(' ')[0], name: label(impact),
        values: data.segment.map(run => run.rows.find(row => row.values[4] === impact)?.values[segmentOrder[state.scenario]] ?? null),
        source: data.segment.map(run => {
          const row = run.rows.find(item => item.values[4] === impact);
          return `${run.label} · ${row ? source('CoF Comparison', row.sourceRow) : 'unavailable'}`;
        }).join('; ')};
    });
    return chart('MR2 segment comparison',
      selector('scenario', 'Scenario', scenarios.map(([code, name], index) => [index, `${code} · ${name}`]), state.scenario),
      bars(values, data.segment.map(run => run.label), true, 'MR2 V2 versus MR2 V1 scenario consequence'),
      'CoF Comparison · rows 4–13 / 17–26. Workbook sample: Route 2026, FromMeasure 1800. Versions use different segment boundaries; this is not a network total.', 'segment');
  };
  const demoStructures = [
    {id: 'DEMO-01', x: 190, y: 120, type: 'Residential'}, {id: 'DEMO-02', x: 280, y: 175, type: 'Commercial'},
    {id: 'DEMO-03', x: 370, y: 310, type: 'Residential'}, {id: 'DEMO-04', x: 460, y: 230, type: 'Residential'},
    {id: 'DEMO-05', x: 540, y: 350, type: 'Commercial'}, {id: 'DEMO-06', x: 650, y: 160, type: 'Shed'},
    {id: 'DEMO-07', x: 700, y: 300, type: 'Residential'}, {id: 'DEMO-08', x: 105, y: 335, type: 'Shed'}
  ];
  const mapMarkup = () => {
    const row = selectedRecord();
    if (!row) return `<section class="lh-cof-card lh-cof-map-card"><header><strong>Segment &amp; buffer map</strong></header><p class="lh-cof-note">No comparison records match the review filters. Clear the route or impact filter to select a segment.</p></section>`;
    const w = 800 / state.zoom, h = 440 / state.zoom;
    const structure = demoStructures.find(item => item.id === state.structure);
    return `<section class="lh-cof-card lh-cof-map-card" aria-label="Illustrative segment and buffer map"><header><strong>Segment &amp; buffer map</strong><div class="lh-cof-controls">
      <button class="lh-button small" type="button" data-cof-zoom="in" aria-label="Zoom in buffer map" ${state.zoom >= 2.5 ? 'disabled' : ''}>+</button>
      <button class="lh-button small" type="button" data-cof-zoom="out" aria-label="Zoom out buffer map" ${state.zoom <= 1 ? 'disabled' : ''}>−</button>
      <button class="lh-button small" type="button" data-cof-map-reset>Reset map</button></div></header>
      <p class="lh-cof-map-disclaimer">Illustrative geometry only — not a GIS result. Buffer distances are demo inputs, not calculated PIR or workbook outputs.</p>
      <div class="lh-cof-map-controls"><div class="lh-cof-controls">${selector('radius', 'Demo buffer radius (m)', [[45, '45 m'], [90, '90 m'], [135, '135 m']], state.radius)}</div>
      <fieldset><legend>Map layers</legend>${[['pipeline', 'Pipeline'], ['structures', 'Structures'], ['scenario', 'Demo buffer'], ['context', 'Context zone']].map(([key, text]) => `<label><input type="checkbox" data-cof-layer="${key}" ${state.layers[key] ? 'checked' : ''}>${text}</label>`).join('')}</fieldset></div>
      <div class="lh-cof-map-viewport"><svg viewBox="${400 - w / 2} ${220 - h / 2} ${w} ${h}" role="group" aria-label="Illustrative local-metre map with selected source segment"><title>Illustrative segment and buffer zones</title><desc>All route and structure geometry is synthetic, reused for the selected workbook record. Distances are local metres, not geographic locations. Select a demo structure to inspect it.</desc>
        <rect x="0" y="0" width="800" height="440" fill="#eef2ed"/>
        <path d="M0 90H800 M0 355H800 M155 0V440 M620 0V440" stroke="#fff" stroke-width="24" fill="none"/>
        <path d="M0 90H800 M0 355H800 M155 0V440 M620 0V440" stroke="#d3d8d1" stroke-width="1" fill="none"/>
        <path d="M0 420Q260 300 335 440M740 0Q650 75 800 125" stroke="#cae6ef" stroke-width="25" fill="none"/>
        ${state.layers.context ? `<rect data-cof-context-zone x="${305 - state.radius * 1.5}" y="${220 - state.radius * 1.5}" width="${190 + state.radius * 3}" height="${state.radius * 3}" rx="${state.radius * 1.5}" fill="#9ce7a3" fill-opacity=".4" stroke="#6b9b76" stroke-dasharray="6 4"/>` : ''}
        ${state.layers.scenario ? `<rect data-cof-buffer-zone x="${305 - state.radius}" y="${220 - state.radius}" width="${190 + state.radius * 2}" height="${state.radius * 2}" rx="${state.radius}" fill="#57c6cc" fill-opacity=".35" stroke="#239ca4" stroke-width="2"/>` : ''}
        ${state.layers.pipeline ? `<path d="M-20 240 Q155 235 305 220 H495 Q650 225 820 180" stroke="#427ec3" stroke-width="5" fill="none"/><path data-cof-selected-segment d="M305 220H495" stroke="#c32984" stroke-width="8" stroke-linecap="round"/><circle cx="305" cy="220" r="5" fill="#1f355e"/><circle cx="495" cy="220" r="5" fill="#1f355e"/>` : ''}
        ${state.layers.structures ? demoStructures.map(item => `<g role="button" tabindex="0" aria-label="Inspect illustrative structure ${item.id}, ${item.type}" aria-pressed="${state.structure === item.id}" data-cof-structure="${item.id}"><title>${item.id} · ${item.type} · illustrative footprint</title><rect x="${item.x - 12}" y="${item.y - 9}" width="24" height="18" rx="2" fill="${state.structure === item.id ? '#1f355e' : '#c99459'}" stroke="${state.structure === item.id ? '#82acff' : '#fff'}" stroke-width="3"/></g>`).join('') : ''}
        <g transform="translate(30 405)" aria-label="100 metre illustrative scale"><path d="M0 -5V0H100V-5" fill="none" stroke="#1f355e" stroke-width="2"/><text x="50" y="-10" text-anchor="middle" font-size="12" fill="#1f355e">100 m · demo</text></g>
      </svg></div>
      <div class="lh-cof-map-legend"><span><i style="background:#c32984"></i>Selected segment</span><span><i style="background:#57c6cc"></i>Demo buffer</span><span><i style="background:#9ce7a3"></i>Context zone (1.5× demo radius)</span><span><i style="background:#c99459"></i>Illustrative structures</span></div>
      <section class="lh-cof-segment-detail" aria-label="Selected source segment"><strong>Route ${escape(row.values[0])} · ${escape(row.values[1])}–${escape(row.values[2])}</strong><small>CoF Comparison · row ${row.sourceRow}. Source measure units unconfirmed. Geometry is not tied to this route.</small>
        <dl><dt>Impact model</dt><dd>${row.values[3] === 'NULL' ? 'Unavailable (source NULL)' : escape(label(row.values[3]))}</dd>
        <dt>V1 → V2 structures</dt><dd>${format(row.values[6])} → ${format(row.values[10])}</dd>
        <dt>V1 → V2 RI (USD)</dt><dd>${format(row.values[7], true)} → ${format(row.values[11], true)}</dd>
        <dt>Workbook difference (USD)</dt><dd>${issue(row) ? `<span class="lh-cof-source-error">${escape(row.values[14] ?? 'Missing')}</span>` : format(row.values[14], true)}</dd></dl>
        <small>RI = rupture with ignition. Source counts are not calculated from the demo map.</small>
        ${structure ? `<p data-cof-structure-detail><strong>${structure.id} · ${structure.type}</strong><br>Illustrative footprint at local (${structure.x}, ${structure.y}) m. No workbook structure association or consequence is assigned.</p>` : '<p>Select a structure on the map to inspect its illustrative footprint.</p>'}
      </section></section>`;
  };
  const tableMarkup = () => {
    const rows = filtered(), pageCount = Math.max(1, Math.ceil(rows.length / 25));
    state.page = Math.min(state.page, pageCount - 1);
    const visible = rows.slice(state.page * 25, (state.page + 1) * 25);
    const selected = selectedRecord()?.sourceRow;
    return `<section class="lh-cof-card lh-cof-review" aria-label="CoF segmentation review"><header><strong>Segmentation &amp; consequence review</strong><div class="lh-cof-controls">
      <label>Route<input type="search" data-cof-control="route" value="${escape(state.route)}" placeholder="Route ID" aria-label="Search CoF route ID"></label>
      ${selector('model', 'Impact model', [['all', 'All models'], ['FATALITY', 'Fatality'], ['PROPERTY_DAMAGE', 'Property damage'], ['NULL', 'Unavailable model']], state.model)}
      ${selector('sort', 'Sort', [['source', 'Source order'], ['difference', 'Largest difference']], state.sort)}
      <label><input type="checkbox" data-cof-control="changed" ${state.changed ? 'checked' : ''}>Differences / source errors only</label>
      ${exportMenu('comparison')}</div></header>
      <p class="lh-cof-note">CoF Comparison · rows 31–3276. RI (rupture with ignition), USD. Segmentation overlaps must not be summed. Match flags and differences are workbook values; errors are shown explicitly.</p>
      <div class="lh-cof-table-scroll"><table><thead><tr>${['Route', 'From / To', 'Impact model', 'V1 structures', 'V1 RI (USD)', 'V2 structures', 'V2 RI (USD)', 'Workbook difference (USD)', 'Source review'].map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead><tbody>
      ${visible.map(row => `<tr class="${selected === row.sourceRow ? 'is-selected' : ''}" aria-selected="${selected === row.sourceRow}"><td><button class="lh-cof-route-select" type="button" data-cof-select="${row.sourceRow}" aria-label="Review route ${escape(row.values[0])}, measures ${escape(row.values[1])} to ${escape(row.values[2])}, source row ${row.sourceRow}">${escape(row.values[0])}</button></td><td>${escape(row.values[1])} / ${escape(row.values[2])}</td><td>${row.values[3] === 'NULL' ? 'Unavailable (source NULL)' : escape(label(row.values[3]))}</td>${[6, 7, 10, 11, 14].map(index => `<td title="${escape(row.values[index])}">${number(row.values[index]) === null ? `<span class="lh-cof-source-error">${escape(row.values[index] ?? 'Missing')}</span>` : format(row.values[index], [7, 11, 14].includes(index))}</td>`).join('')}<td><details><summary>${issue(row) ? 'Source error' : changed(row) ? 'Difference' : 'Match'} · row ${row.sourceRow}</summary><dl>${comparisonHeaders.map((name, index) => `<dt>${escape(name)}</dt><dd>${escape(row.values[index] ?? 'Missing')}</dd>`).join('')}</dl></details></td></tr>`).join('') || '<tr><td colspan="9">No source rows match these filters.</td></tr>'}
      </tbody></table></div><footer><span>${rows.length ? state.page * 25 + 1 : 0}–${Math.min(rows.length, (state.page + 1) * 25)} of ${rows.length.toLocaleString()} source rows</span><div><button class="lh-button small" type="button" data-cof-page="-1" ${state.page === 0 ? 'disabled' : ''}>Previous</button><span>Page ${state.page + 1} of ${pageCount}</span><button class="lh-button small" type="button" data-cof-page="1" ${state.page + 1 === pageCount ? 'disabled' : ''}>Next</button></div></footer></section>`;
  };
  const render = (canComment = false) => {
    if (!canComment) summaryDrill.view = 'results';
    return `<div class="lh-cof-dashboard" aria-label="CoF refinement dashboard">
      ${spotMarkup(canComment)}</div>`;
  };
  const download = (rows, name) => {
    const csv = rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = name;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const exportImage = async (card, key) => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('The browser could not create the chart image.');
    const commands = [];
    let y = 30;
    const text = (value, bold = false) => {
      context.font = `${bold ? 'bold ' : ''}16px Arial`;
      let line = '';
      for (const word of String(value).trim().split(/\s+/)) {
        if (context.measureText(`${line} ${word}`).width > 1130 && line) {
          commands.push({text: line, y, bold}); y += 24; line = '';
        }
        line += `${line ? ' ' : ''}${word}`;
      }
      if (line) { commands.push({text: line, y, bold}); y += 26; }
    };
    text(card.querySelector('header > strong, figcaption > strong').textContent, true);
    card.querySelectorAll('header select, figcaption select').forEach(select => text(`${select.getAttribute('aria-label')}: ${select.selectedOptions[0].textContent}`));
    card.querySelectorAll(':scope > .lh-cof-evidence-gap, :scope > .lh-cof-spot-context').forEach(item => text(item.textContent));
    const svg = card.querySelector('.lh-cof-plot svg');
    let image = null, imageY = 0, imageHeight = 0;
    if (svg) {
      const clone = svg.cloneNode(true), plot = svg.viewBox.baseVal;
      imageHeight = Math.round(1140 * plot.height / plot.width);
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.setAttribute('width', '1140');
      clone.setAttribute('height', String(imageHeight));
      const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], {type: 'image/svg+xml;charset=utf-8'}));
      try {
        image = new Image();
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error('The chart could not be rendered as an image.'));
          image.src = url;
        });
      } finally { URL.revokeObjectURL(url); }
      imageY = y; y += imageHeight + 20;
      card.querySelectorAll('.lh-cof-scenario-values > span, .lh-cof-legend, .lh-cof-scenario-review tbody tr').forEach(item => text(item.textContent));
      if (key === 'bounds') scenarios.forEach(([code], index) => {
        const check = peopleCheck(index);
        text(`${code}: result ${check.entry.actual || 'Not supplied'}; limits ${check.entry.min || 'Not supplied'}–${check.entry.max || 'Not supplied'} people; ${check.status}`);
      });
    } else if (key === 'lookup') {
      card.querySelectorAll('[data-cof-lookup-row]').forEach(row => {
        const index = Number(row.dataset.cofLookupRow), check = lookupCheck(index);
        text(`${scenarios[index][0]} · ${format(check.actual, true)} · entered lookup: ${check.raw === undefined || check.raw === '' ? 'Not supplied' : `${check.raw} RU`} · ${check.status}`, true);
        const track = row.querySelector('.lh-cof-lookup-track');
        commands.push({bar: parseFloat(track.querySelector('i').style.width) * 7, marker: track.querySelector('em') ? parseFloat(track.querySelector('em').style.left) * 7 : null, y});
        y += 38;
      });
      text('Teal bars: sample result RU. Blue markers: entered lookup RU.');
    } else {
      text('Current filtered page only. Export chart as data for all filtered records.');
      card.querySelectorAll('table tr').forEach(row => text([...row.cells].map(cell => cell.textContent.trim()).join(' | ')));
    }
    card.querySelectorAll(':scope > .lh-cof-note').forEach(item => text(item.textContent));
    text(`Workbook snapshot · ${data.filename}`);
    canvas.width = 1200; canvas.height = Math.ceil(y + 24);
    context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height);
    if (image) context.drawImage(image, 30, imageY, 1140, imageHeight);
    commands.forEach(command => {
      if (command.bar !== undefined) {
        context.fillStyle = '#f2f3f4'; context.fillRect(30, command.y, 700, 16);
        context.fillStyle = '#51b0b0'; context.fillRect(30, command.y, command.bar, 16);
        if (command.marker != null) { context.fillStyle = '#427ec3'; context.fillRect(29 + command.marker, command.y - 3, 3, 22); }
      } else {
        context.fillStyle = '#1f355e'; context.font = `${command.bold ? 'bold ' : ''}16px Arial`;
        context.fillText(command.text, 30, command.y);
      }
    });
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('The browser could not encode the chart image.');
    const url = URL.createObjectURL(blob), anchor = document.createElement('a');
    anchor.href = url; anchor.download = `cof-${key}.png`; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const bind = (host, canComment = () => false, commentAuthor = 'Jana Admin') => {
    summaryPlotObserver.disconnect();
    const dashboard = host.querySelector('.lh-cof-dashboard');
    if (!dashboard) return;
    const summarySvg = dashboard.querySelector('.lh-cof-summary-overview-plot svg');
    if (summarySvg) {
      layoutSummaryPlot(summarySvg);
      summaryPlotObserver.observe(summarySvg);
    }
    const map = host.querySelector('.lh-cof-map-rail');
    const mapClose = map.querySelector('[data-cof-map-close]');
    mapClose.onclick = () => {
      mapOpen = false;
      map.hidden = true;
      layoutScatter();
      const selected = dashboard.querySelector('[data-cof-summary-route][aria-pressed="true"]')
        || dashboard.querySelector('[data-cof-point][aria-pressed="true"]')
        || dashboard.querySelector('[data-cof-spot="metric"]');
      selected?.focus();
    };
    map.hidden = !mapOpen;
    layoutScatter();
    paintStructureColors(map);
    bindMapControls(map, bufferView);
    syncDetachedMap();
    map.querySelector('[data-cof-map-popout]')?.addEventListener('click', () => {
      if (!openMapWindow(map)) return;
      mapOpen = false;
      map.hidden = true;
      layoutScatter();
    });
    const pointTooltip = dashboard.querySelector('.lh-cof-point-tooltip');
    const hidePointTooltip = point => {
      pointTooltip.hidden = true;
      point.removeAttribute('aria-describedby');
    };
    dashboard.querySelectorAll('[data-cof-point-tooltip]').forEach(point => {
      const show = event => {
        pointTooltip.textContent = point.dataset.cofPointTooltip;
        pointTooltip.hidden = false;
        pointTooltip.style.left = '8px';
        pointTooltip.style.top = '8px';
        point.setAttribute('aria-describedby', pointTooltip.id);
        const bounds = point.getBoundingClientRect();
        const x = event.type.startsWith('pointer') ? event.clientX : bounds.right;
        const y = event.type.startsWith('pointer') ? event.clientY : bounds.top;
        const width = pointTooltip.offsetWidth, height = pointTooltip.offsetHeight;
        pointTooltip.style.left = `${Math.max(8, Math.min(x + 14, innerWidth - width - 8))}px`;
        pointTooltip.style.top = `${Math.max(8, y + height + 18 > innerHeight ? y - height - 12 : y + 14)}px`;
        const placed = pointTooltip.getBoundingClientRect();
        if (placed.bottom > innerHeight - 8) pointTooltip.style.top = `${Math.max(8, parseFloat(pointTooltip.style.top) - (placed.bottom - innerHeight + 8))}px`;
      };
      point.addEventListener('pointerenter', show);
      point.addEventListener('pointermove', show);
      point.addEventListener('pointerleave', () => hidePointTooltip(point));
      point.addEventListener('focus', show);
      point.addEventListener('blur', () => hidePointTooltip(point));
      point.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.preventDefault(); hidePointTooltip(point); }
      });
    });
    dashboard.querySelectorAll('.lh-cof-export-menu').forEach(menu => {
      menu.addEventListener('toggle', () => {
        if (menu.open) host.querySelectorAll('.lh-validation-chart-menu').forEach(other => { if (other !== menu) other.open = false; });
      });
      menu.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        event.preventDefault(); event.stopPropagation();
        menu.open = false; menu.querySelector('summary').focus();
      });
    });
    const closeExportMenu = button => {
      const menu = button.closest('.lh-cof-export-menu');
      if (menu) { menu.open = false; menu.querySelector('summary').focus({preventScroll: true}); }
    };
    dashboard.querySelectorAll('[data-cof-image]').forEach(button => button.addEventListener('click', async () => {
      closeExportMenu(button);
      const card = button.closest('.lh-cof-card');
      card.querySelector('[data-cof-export-error]')?.remove();
      try { await exportImage(card, button.dataset.cofImage); }
      catch (error) {
        console.error('CoF chart image export failed', error);
        const message = document.createElement('p');
        message.className = 'lh-cof-evidence-gap';
        message.dataset.cofExportError = '';
        message.setAttribute('role', 'alert');
        message.textContent = `Chart export failed: ${error.message}`;
        card.appendChild(message);
      }
    }));
    const refresh = (focusSelector = '', preserveTableScroll = true) => {
      const disclosures = [...dashboard.querySelectorAll('[data-cof-disclosure]')].filter(item => item.open).map(item => item.dataset.cofDisclosure);
      const openMenu = map.querySelector('[data-cof-map-menu][open]')?.dataset.cofMapMenu;
      const tableScroll = dashboard.querySelector('.lh-cof-summary-table')?.scrollTop ?? 0;
      dashboard.outerHTML = render(canComment());
      map.innerHTML = renderMap();
      if (openMenu) map.querySelector(`[data-cof-map-menu="${openMenu}"]`)?.setAttribute('open','');
      const table = host.querySelector('.lh-cof-summary-table');
      if (table && preserveTableScroll) table.scrollTop = tableScroll;
      disclosures.forEach(key => { host.querySelector(`[data-cof-disclosure="${key}"]`).open = true; });
      bind(host, canComment, commentAuthor);
      if (focusSelector) host.querySelector(focusSelector)?.focus({preventScroll: true});
    };
    const activate = (selector, action) => dashboard.querySelectorAll(selector).forEach(control => {
      control.addEventListener('click', () => action(control));
      if (control.tagName.toLowerCase() !== 'button') control.addEventListener('keydown', event => {
        if (!['Enter',' '].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        action(control);
      });
    });
    activate('[data-cof-summary-stack]', control => {
      summaryDrill.scenario = control.dataset.cofSummaryStack;
      const item=summaryScenarios.find(item=>scenarios[item.index][0]===summaryDrill.scenario);
      summaryDrill.model = [...visibleSummaryRows()].sort((a,b)=>(number(summaryValue(b,item.column)) ?? -1)-(number(summaryValue(a,item.column)) ?? -1))[0]?.values[0] || '';
      summaryDrill.asset = '';
      summaryDrill.view = 'results';
      refresh(summaryDrill.model ? `[data-cof-summary-impact="${summaryDrill.model}"]` : '[data-cof-summary-back]');
      const card = host.querySelector('.lh-cof-summary-card');
      card.scrollIntoView({block:'start'});
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const timing = {duration:300,easing:'cubic-bezier(.2,.8,.2,1)'};
        card.querySelector('.lh-cof-summary-route-panel').animate([
          {opacity:0,transform:'translateY(12px)'}, {opacity:1,transform:'translateY(0)'}
        ],timing);
        card.querySelectorAll('.lh-cof-summary-impact-bar').forEach(bar => bar.animate([
          {transform:'scaleX(0)'}, {transform:'scaleX(1)'}
        ],timing));
      }
    });
    activate('[data-cof-summary-impact]', control => {
      summaryDrill.model = control.dataset.cofSummaryImpact;
      summaryDrill.asset = '';
      refresh(`[data-cof-summary-impact="${summaryDrill.model}"]`);
    });
    activate('[data-cof-summary-route]', control => {
      const row = summaryRouteRanking().rows[Number(control.dataset.cofSummaryRoute)];
      summaryDrill.asset = assetId(row);
      mapOpen = !activeDetachedMap();
      refresh(`[data-cof-summary-route="${control.dataset.cofSummaryRoute}"]`);
    });
    if (canComment()) {
      activate('[data-cof-summary-view]', control => {
        if (!canComment()) return;
        const view = control.dataset.cofSummaryView;
        summaryDrill.view = view;
        refresh(`[data-cof-summary-view="${view}"]`, false);
      });
      const rows = summaryDrill.view === 'comments' && summaryDrill.scenario ? summaryRouteRanking().rows.slice(0,20) : [];
      dashboard.querySelectorAll('[data-cof-summary-comment]').forEach(form => {
        const index = form.dataset.cofSummaryComment;
        const key = summaryCommentKey(rows[Number(index)]);
        const input = form.elements.comment;
        input.addEventListener('input', () => {
          if (canComment()) summaryCommentDrafts.set(key,input.value);
          input.setCustomValidity('');
        });
        form.addEventListener('submit', event => {
          event.preventDefault();
          if (!canComment()) return;
          const text = input.value.trim();
          if (!text || text.length > 2000) {
            input.setCustomValidity('Enter a comment of 1 to 2,000 characters.');
            input.reportValidity();
            return;
          }
          summaryComments.set(key,[...(summaryComments.get(key) || []),{text,user:commentAuthor,date:new Date().toISOString()}]);
          summaryCommentDrafts.delete(key);
          refresh(`[data-cof-summary-comment="${index}"] textarea`);
        });
      });
    }
    dashboard.querySelectorAll('[data-cof-summary-row]').forEach(row => row.addEventListener('click', event => {
      if (!event.target.closest('button')) row.querySelector('[data-cof-summary-route]').click();
    }));
    activate('[data-cof-summary-back]', () => {
      const scenario=summaryDrill.scenario;
      summaryDrill.scenario = summaryDrill.model = summaryDrill.asset = '';
      refresh(`[data-cof-summary-stack="${scenario}"]`);
      host.querySelector(`[data-cof-summary-stack="${scenario}"]`)?.scrollIntoView({block:'nearest'});
    });
    dashboard.querySelectorAll('[data-cof-spot]').forEach(control => control.addEventListener('change', () => {
      const key = control.dataset.cofSpot;
      spot[key] = key === 'version' ? Number(control.value) : control.value;
      if (['metric', 'version', 'group'].includes(key)) spot.asset = summaryDrill.asset = '';
      if (key === 'metric') spot.scope = spot.metric === 'INJURY' ? 'sample' : 'asset';
      if (key === 'metric' && spot.metric !== 'PROPERTY_DAMAGE') spot.people = spot.metric === 'INJURY' ? 'injuries' : 'fatalities';
      refresh(`[data-cof-spot="${key}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-summary-legend]').forEach(button => button.addEventListener('click', () => {
      const model = button.dataset.cofSummaryLegend;
      if (hiddenSummaryModels.has(model)) hiddenSummaryModels.delete(model);
      else hiddenSummaryModels.add(model);
      refresh(`[data-cof-summary-legend="${model}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-asset], [data-cof-point]').forEach(button => {
      const selectAsset = () => {
        summaryDrill.asset = '';
        if (button.hasAttribute('data-cof-point')) mapOpen = !activeDetachedMap();
        if (button.hasAttribute('data-cof-route-stack')) spot.metric = 'ALL';
        spot.asset = button.dataset.cofAsset || button.dataset.cofPoint;
        spot.scope = spot.metric === 'INJURY' ? 'sample' : 'asset';
        const asset = activeAsset();
        if (asset && !asset.sample) {
          state.route = asset.route;
          state.model = spot.metric === 'ALL' ? 'all' : spot.metric;
          state.changed = false;
          state.sort = 'source';
          state.selectedRow = asset.row.sourceRow;
          state.page = Math.max(0, Math.floor(filtered().indexOf(asset.row) / 25));
          state.structure = null;
        }
        refresh();
        const attribute = button.hasAttribute('data-cof-point') ? 'data-cof-point' : 'data-cof-asset';
        [...host.querySelectorAll(`[${attribute}]`)].find(item => item.getAttribute(attribute) === spot.asset)?.focus({preventScroll: true});
      };
      button.addEventListener('click', selectAsset);
      if (button.hasAttribute('data-cof-asset')) button.addEventListener('keydown', event => {
        if (!['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        selectAsset();
      });
      if (button.hasAttribute('data-cof-point')) button.addEventListener('keydown', event => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          const points = [...dashboard.querySelectorAll('[data-cof-point]')], index = points.indexOf(button);
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? points.length - 1
            : Math.max(0, Math.min(points.length - 1, index + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1)));
          points[next].dispatchEvent(new MouseEvent('click'));
          return;
        }
        if (!['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        selectAsset();
      });
    });
    dashboard.querySelectorAll('[data-cof-lookup]').forEach(input => input.addEventListener('change', () => {
      if (input.validity.badInput) { input.reportValidity(); return; }
      lookupInputs.set(lookupKey(Number(input.dataset.cofLookup)), input.value);
      refresh(`[data-cof-lookup="${input.dataset.cofLookup}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-people]').forEach(input => input.addEventListener('change', () => {
      if (input.validity.badInput) { input.reportValidity(); return; }
      const [index, field] = input.dataset.cofPeople.split(':');
      const key = peopleKey(Number(index));
      peopleInputs.set(key, {...peopleInputs.get(key), [field]: input.value});
      refresh(`[data-cof-people="${input.dataset.cofPeople}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-clear]').forEach(button => button.addEventListener('click', () => {
      scenarios.forEach((_, index) => {
        if (button.dataset.cofClear === 'lookup') lookupInputs.delete(lookupKey(index));
        else peopleInputs.delete(peopleKey(index));
      });
      refresh(`[data-cof-clear="${button.dataset.cofClear}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-spot-export]').forEach(button => button.addEventListener('click', () => {
      closeExportMenu(button);
      const key = button.dataset.cofSpotExport, version = data.segment[spot.version].label;
      let rows;
      if (key === 'summary-routes') rows = [
        ['Version','Scenario','Impact model','Rank','Route','From measure','To measure','Structures','Highest segment RU (not route sum)','Source','Coverage'],
        ...summaryRouteRanking().rows.slice(0,20).map((row,index)=>[version,summaryDrill.scenario,summaryDrill.model,index+1,row.route,row.from,row.to,row.structures,row.value,row.lineage,'Available source rows only; incomplete network coverage'])
      ];
      else if (key === 'summary-models') {
        const item=summaryScenarios.find(item=>scenarios[item.index][0]===summaryDrill.scenario);
        rows=[['Scenario','Impact model','Maximum RU','Source sheet','Source row','Prototype override'],
          ...visibleSummaryRows().map(row=>[summaryDrill.scenario,row.values[0],summaryValue(row,item.column),'SA Summary',row.sourceRow,isSummaryOverride(row,item.column)])];
      }
      else if (key === 'sa-summary') rows = [
        ['Source sheet','Source row','Impact model',...summaryScenarios.map(item => `Max_${scenarios[item.index][0]} RU`)],
        ...visibleSummaryRows().map(row => ['SA Summary',row.sourceRow,row.values[0],...summaryScenarios.map(item => summaryValue(row,item.column))])
      ];
      else if (key === 'structures') rows = [
        ['Workbook version', 'Ranking', 'Metric', 'Scenario', 'Route', 'From', 'To', 'RI RU (available costs only)', 'Structures associated with buffer (peak segment if route)', 'Occupants', 'Source rows', 'Coverage',...consequenceModels.map(model => `${label(model)} RU`)],
        ...rankAssets().rows.map(row => [version, spot.group, spot.metric, 'RI', row.route, row.from, row.to, row.value, row.structures, 'Not supplied', row.refs.join(';'), `${costCoverage(row)}; ${row.sample ? 'Route 2026 sample only' : 'Unique version segments; no route sums'}`,...consequenceModels.map(model => row.components ? row.components[model] ?? 'Not supplied' : model === row.model ? row.value : 'Not selected')])
      ];
      else if (key === 'lookup') rows = [
        ['Workbook version', 'Scope', 'Model', 'Scenario', 'Result RU', 'Entered reference RU', 'Status', 'Source row'],
        ...scenarios.map(([code], index) => {
          const check = lookupCheck(index);
          return [version, 'Route 2026 sample only', spot.lookup, code, check.actual, check.raw, check.status, check.row.sourceRow];
        })
      ];
      else if (key === 'bounds') rows = [
        ['Workbook version', 'Context', 'Measure', 'Scenario', 'Extracted minimum (not limits)', 'Extracted maximum (not limits)', 'Entered people result', 'Entered minimum', 'Entered maximum', 'Status'],
        ...scenarios.map(([code], index) => {
          const check = peopleCheck(index);
          return [version, scenarioContext().name, spot.people, code, ...data[spot.people].values.slice(index * 2, index * 2 + 2), check.entry.actual, check.entry.min, check.entry.max, check.status];
        })
      ];
      else {
        const context = scenarioContext();
        rows = [['Workbook version', 'Context', 'Metric', 'Scenario', 'RU', 'Source rows', 'Coverage'],
          ...scenarios.map(([code], index) => [version, context.name, spot.metric, code, context.values[index] ?? 'Not supplied', context.values[index] === null ? '' : context.refs.join(';'), context.values[index] === null ? 'Not supplied' : context.coverage])];
      }
      download(rows, `cof-spot-check-${key}.csv`);
    }));
    dashboard.querySelectorAll('[data-cof-control]').forEach(control => control.addEventListener('change', () => {
      const key = control.dataset.cofControl;
      state[key] = key === 'changed' ? control.checked : ['scenario', 'radius'].includes(key) ? Number(control.value) : control.value;
      if (['route', 'model', 'changed', 'sort'].includes(key)) {
        state.page = 0;
        state.selectedRow = null;
        state.structure = null;
      }
      refresh();
      host.querySelector(`[data-cof-control="${key}"]`).focus({preventScroll: true});
    }));
    dashboard.querySelectorAll('[data-cof-scenario]').forEach(button => button.addEventListener('click', () => {
      state.scenario = Number(button.dataset.cofScenario);
      state.detail = true;
      refresh(`button[data-cof-scenario="${state.scenario}"]`);
    }));
    dashboard.querySelector('[data-cof-scenario-back]')?.addEventListener('click', () => {
      state.detail = false;
      refresh(`button[data-cof-scenario="${state.scenario}"]`);
    });
    dashboard.querySelectorAll('[data-cof-impact]').forEach(button => button.addEventListener('click', () => {
      state.impact = button.dataset.cofImpact;
      refresh(`[data-cof-impact="${state.impact}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-select]').forEach(button => button.addEventListener('click', () => {
      state.selectedRow = Number(button.dataset.cofSelect);
      state.structure = null;
      refresh(`[data-cof-select="${state.selectedRow}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-layer]').forEach(control => control.addEventListener('change', () => {
      state.layers[control.dataset.cofLayer] = control.checked;
      if (control.dataset.cofLayer === 'structures' && !control.checked) state.structure = null;
      refresh(`[data-cof-layer="${control.dataset.cofLayer}"]`);
    }));
    dashboard.querySelectorAll('[data-cof-zoom]').forEach(button => button.addEventListener('click', () => {
      state.zoom = Math.max(1, Math.min(2.5, state.zoom + (button.dataset.cofZoom === 'in' ? 0.25 : -0.25)));
      refresh(`[data-cof-zoom="${button.dataset.cofZoom}"]:not(:disabled), [data-cof-map-reset]`);
    }));
    dashboard.querySelector('[data-cof-map-reset]')?.addEventListener('click', () => {
      state.zoom = 1;
      state.radius = 90;
      state.structure = null;
      Object.keys(state.layers).forEach(key => { state.layers[key] = true; });
      refresh('[data-cof-map-reset]');
    });
    dashboard.querySelectorAll('[data-cof-structure]').forEach(shape => {
      const select = () => {
        state.structure = shape.dataset.cofStructure;
        refresh(`[data-cof-structure="${state.structure}"]`);
      };
      shape.addEventListener('click', select);
      shape.addEventListener('keydown', event => {
        if (!['Enter', ' '].includes(event.key)) return;
        event.preventDefault();
        select();
      });
    });
    dashboard.querySelectorAll('[data-cof-page]').forEach(button => button.addEventListener('click', () => {
      state.page += Number(button.dataset.cofPage);
      state.selectedRow = filtered()[state.page * 25]?.sourceRow ?? null;
      state.structure = null;
      refresh();
      host.querySelector(`[data-cof-page="${button.dataset.cofPage}"]`).focus({preventScroll: true});
    }));
    dashboard.querySelectorAll('[data-cof-export]').forEach(button => button.addEventListener('click', () => {
      closeExportMenu(button);
      const key = button.dataset.cofExport;
      if (key === 'comparison') download([['Source sheet', 'Source row', ...comparisonHeaders], ...filtered().map(row => ['CoF Comparison', row.sourceRow, ...row.values])], 'cof-segmentation-review.csv');
      else if (key === 'summary') {
        const row = data.summary.find(item => item.values[0] === state.impact);
        download([['Source sheet', 'Source row', 'Impact model', ...scenarios.map(([code]) => code)], ['SA Summary', row.sourceRow, state.impact, ...summaryOrder.map(index => row.values[index + 1])]], 'cof-scenario-maxima.csv');
      } else if (key === 'people') download([['Source sheet', 'Source row', ...scenarios.flatMap(([code]) => [`Min_${code}`, `Max_${code}`])], [label(state.people), data[state.people].sourceRow, ...data[state.people].values]], 'cof-human-consequence-bounds.csv');
      else download([['Version', 'Source row', 'Impact model', 'Scenario', 'USD'], ...data.segment.flatMap(run => run.rows.map(row => [run.label, row.sourceRow, row.values[4], scenarios[state.scenario][0], row.values[segmentOrder[state.scenario]]]))], 'cof-mr2-segment-comparison.csv');
    }));
  };
  const bindMapControls = (map, view) => {
    const zoomButtons = map.querySelectorAll('[data-cof-buffer-zoom]');
    zoomButtons.forEach(button => button.addEventListener('click', () => {
      view.zoom = Math.max(1, Math.min(3, view.zoom + (button.dataset.cofBufferZoom === 'in' ? .5 : -.5)));
      map.querySelector('.lh-cof-satellite-scene').style.transform = `scale(${view.zoom})`;
      zoomButtons.forEach(control => {
        control.disabled = control.dataset.cofBufferZoom === 'in' ? view.zoom >= 3 : view.zoom <= 1;
      });
    }));
    map.querySelectorAll('[data-cof-buffer-layer-toggle]').forEach(control => control.addEventListener('change', () => {
      const key = control.dataset.cofBufferLayerToggle;
      view[key] = control.checked;
      map.querySelector(`[data-cof-buffer-layer="${key}"]`).toggleAttribute('hidden', !control.checked);
    }));
    const menus = map.querySelectorAll('[data-cof-map-menu]');
    menus.forEach(menu => {
      menu.addEventListener('toggle', () => {
        if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
      });
      menu.addEventListener('keydown', event => {
        if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); }
      });
    });
  };
  const syncDetachedMap = () => {
    const detached = activeDetachedMap();
    if (!detached) return;
    const {doc, view} = detached;
    const menu = doc.querySelector('[data-cof-map-menu][open]')?.dataset.cofMapMenu;
    const template = doc.createElement('template');
    template.innerHTML = renderMap(view);
    const card = template.content.firstElementChild;
    card.querySelectorAll('[data-cof-map-close], [data-cof-map-popout]').forEach(button => button.remove());
    if (menu) card.querySelector(`[data-cof-map-menu="${menu}"]`)?.setAttribute('open','');
    paintStructureColors(card);
    bindMapControls(card, view);
    doc.body.replaceChildren(card);
  };
  const openMapWindow = map => {
    const popout = window.open('about:blank', '_blank', 'popup,width=1000,height=740');
    let status = map.querySelector('[data-cof-map-popout-status]');
    if (!popout) {
      if (!status) {
        status = document.createElement('p');
        status.className = 'lh-cof-note';
        status.dataset.cofMapPopoutStatus = '';
        status.setAttribute('role','alert');
        map.querySelector('.lh-cof-buffer-map > header').after(status);
      }
      status.textContent = 'The map window was blocked. Allow pop-ups for this site and try again.';
      return false;
    }
    status?.remove();
    popout.opener = null;
    const doc = popout.document;
    doc.documentElement.lang = 'en';
    doc.title = 'Segment & buffer map | Lighthouse TIMP';
    const viewport = doc.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1';
    doc.head.append(viewport, doc.importNode(document.querySelector('style[data-cof-map-styles]'),true));
    const style = doc.createElement('style');
    style.textContent = 'body { margin: 0; height: 100dvh; font: 14px Inter, system-ui, sans-serif; color: #1f355e; } .lh-cof-buffer-map { border: 0; border-radius: 0; }';
    doc.head.append(style);
    const detached = {window: popout, doc, view: {...bufferView}};
    detachedMap = detached;
    popout.addEventListener('pagehide', () => {
      if (detachedMap === detached) detachedMap = null;
    }, {once:true});
    syncDetachedMap();
    popout.focus();
    return true;
  };
  const layoutSummaryPlot = svg => {
    if (!svg.clientWidth || !svg.clientHeight) return;
    const {left,right,height} = summaryPlot;
    const width = svg.clientWidth * height / svg.clientHeight;
    const span = width - left - right;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.querySelectorAll('[data-cof-summary-x]').forEach(node => {
      const x = left + Number(node.dataset.cofSummaryX) * span + Number(node.dataset.cofSummaryOffset || 0);
      if (node.localName === 'line') {
        node.setAttribute('x1',x);
        node.setAttribute('x2',x);
      } else node.setAttribute('x',x);
      if (node.hasAttribute('data-cof-summary-width')) node.setAttribute('width',Number(node.dataset.cofSummaryWidth) * span);
    });
  };
  const summaryPlotObserver = new ResizeObserver(entries => entries.forEach(({target}) => layoutSummaryPlot(target)));
  const layoutScatter = () => {
    const svg = document.querySelector('.lh-cof-scatter-card .lh-cof-plot svg');
    if (!svg || !svg.clientWidth || !svg.clientHeight) return;
    const width = svg.clientWidth, height = svg.clientHeight;
    const top = 24, bottom = height - 58;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.querySelectorAll('[x], [x1], [cx]').forEach(node => {
      ['x', 'x1', 'x2', 'cx'].forEach(attribute => {
        if (!node.hasAttribute(attribute)) return;
        const key = `cofBase${attribute}`;
        if (node.dataset[key] === undefined) node.dataset[key] = node.getAttribute(attribute);
        const base = Number(node.dataset[key]);
        node.setAttribute(attribute, base === 16 ? 16 : base === 60 ? 70 : 80 + (base - 70) / 470 * (width - 135));
      });
    });
    svg.querySelectorAll('[data-cof-y]').forEach(node => {
      const y = bottom - Number(node.dataset.cofY) * (bottom - top);
      if (node.tagName.toLowerCase() === 'line') {
        node.setAttribute('y1', y); node.setAttribute('y2', y);
      } else node.setAttribute(node.tagName.toLowerCase() === 'circle' ? 'cy' : 'y', y + (node.tagName.toLowerCase() === 'text' ? 4 : 0));
    });
    svg.querySelectorAll('[data-cof-x-tick]').forEach(node => node.setAttribute('y', bottom + 20));
    svg.querySelector('[data-cof-x-label]').setAttribute('y', height - 8);
    const label = svg.querySelector('[data-cof-y-label]'), middle = (top + bottom) / 2;
    label.setAttribute('y', middle);
    label.setAttribute('transform', `rotate(-90 16 ${middle})`);
  };
  window.addEventListener('resize', layoutScatter);
  window.lhCofDashboard = {render, renderMap, bind, routeBounds, demoStructureTypes,
    setStructureTypeResolver(resolve) { structureTypeFor = resolve; },
    setStructureColors(root, colors) {
      structureColors.clear();
      for (const [type,color] of colors) {
        if (/^#[0-9a-f]{6}$/i.test(color)) structureColors.set(type,color);
      }
      paintStructureColors(root);
    },
    setRouteRanges(ranges) {
    routeRanges = ranges;
    spot.asset = summaryDrill.asset = '';
  }};
})();
