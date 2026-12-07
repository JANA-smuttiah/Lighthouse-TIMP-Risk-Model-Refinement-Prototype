/* Illustrative TIMP assessment catalog adapted from the supplied Platform Prototype. */
window.lhAssessments = {
  create({escapeHtml, showToast, onDashboard, onCreate, onConfigure, supportsMultiple}) {
    const definitions = [
      ['Model Run 5','Pipeline',2026,10], ['Model Run 1','Stations',2026,3],
      ['Model Run 4','Pipeline',2025,10], ['Model Run 3','Pipeline',2024,10],
      ['Model Run 2','Pipeline',2023,10], ['Model Run 1','Pipeline',2022,10]
    ];
    const routes = [
      'IndustrialCorpSystem Pr-A_CR100','ParkwayCorpSystem Pr-Charlie_CR101',
      'JANACorpSystem Pr-D_CR101','ParkwayCorpSystem Pr-Foxtrot_CR100',
      'ParkwayCorpSystem Pr-Alpha_CR102','CanadaGasCorpSystem Pr-E_CR100',
      'IndustrialCorpSystem Pr-C_CR102','CanadaGasCorpSystem Pr-B_CR101',
      'IndustrialCorpSystem Pr-B_CR101','ParkwayCorpSystem Pr-Bravo_CR100'
    ];
    const stations = ['North Regulator Station','Central Regulator Station','South Regulator Station','West Regulator Station'];
    const runs = definitions.map(([name,assets,year,forecast],index) => ({
      id:`run-${index + 1}`,name,assets,type:'Baseline',year,forecast:`${forecast} Years`,
      dataDate:`12/31/${year - 1}`,runDate:`02/0${index + 1}/${year}`,
      version:`V${3 - index % 3}`,configuration:`LoF: LoF-v${3 - index % 3}, CoF: CoF-v${3 - index % 3}, Risk: Risk-v${3 - index % 3}`,
      archived:false
    }));
    const scenario = (baseline,kind,index) => {
      const station = baseline.assets === 'Stations';
      const repair = kind === 'What-If' && index % 2 === 0;
      const selectedRoutes = kind === 'What-If' && index % 3 === 2;
      const assets = kind === 'What-If' ? selectedRoutes ? routes.slice(0,5) : routes : station ? stations : routes;
      const attribute = kind === 'What-If' ? repair ? 'Corrosion Depth (%)' : 'Coating Condition'
        : station ? index ? 'Cathodic Protection' : 'Equipment Condition'
          : index ? 'Wall Thickness (in)' : 'Coating Condition';
      const [operator,threshold,before,after] = kind === 'What-If'
        ? repair ? ['Greater Than','30','40','10'] : ['Equals','Poor','Poor','Good']
        : station ? index ? ['Equals','False','False','True'] : ['Equals','Poor','Poor','Good']
          : index ? ['Less Than','0.250','0.200','0.375'] : ['Equals','Poor','Poor','Good'];
      return {
        scope:selectedRoutes ? 'Selected Routes' : kind === 'Mitigation' && station ? 'All Stations' : 'Entire Network',
        assetLabel:kind === 'Mitigation' && station ? 'Station' : 'Route',assets,
        threat:station && !index && kind === 'Mitigation' ? 'Equipment Failure' : 'External Corrosion',
        attribute,operator,threshold,after,
        changes:repair ? assets.map((asset,i) => ({asset,before:String(10 + i % 8 * 10),after})).filter(change => Number(change.before) > 30)
          : assets.filter((_,i) => i % 3 === 0).map(asset => ({asset,before,after}))
      };
    };
    const children = runs.flatMap((baseline,i) => [0,1].map(index => ({
      ...baseline,id:`${baseline.id}-mitigation-${index + 1}`,baselineId:baseline.id,baselineName:baseline.name,
      name:(baseline.assets === 'Stations' ? ['Equipment Renewal','Corrosion Protection'] : ['Coating Upgrade','Pipe Replacement'])[index],
      type:'Mitigation',runDate:`02/${String(i + 1 + 7 * (index + 1)).padStart(2,'0')}/${baseline.year}`,
      scenario:scenario(baseline,'Mitigation',index)
    })));
    const whatIfParents = [0,0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5];
    whatIfParents.forEach((parent,index) => {
      const baseline = runs[parent],number = index + 1;
      children.push({
        ...baseline,id:`wis-${number}`,baselineId:baseline.id,baselineName:baseline.name,
        name:`${number % 2 ? 'Coating_Improvement' : 'Corrosion_Repair'}_${number}`,
        type:'What-If',runDate:`10/${String(28 - index).padStart(2,'0')}/2026`,
        scenario:scenario(baseline,'What-If',number)
      });
    });
    const columns = [
      ['name','Assessment Name'],['type','Assessment Type'],['assets','System Part'],
      ['year','Analysis Year'],['forecast','Forecast'],['dataDate','Data as of Date'],['runDate','Run Date']
    ];
    const state = {search:'',selected:new Set(),expanded:new Set(),collapsed:new Set(),main:'run-1'};
    const storageKey = 'lighthouse-timp-main-assessment';
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored && !runs.some(run => run.id === stored)) showToast('The saved main assessment is unavailable. Model Run 5 is used instead.');
      else if (stored) state.main = stored;
    } catch {
      showToast('The main assessment setting could not be loaded. Using Model Run 5 for this session.');
    }
    const entries = () => [...runs,...children];
    const label = run => `${run.name}${run.baselineName ? ` / ${run.baselineName}` : ''} (${run.assets}, ${run.year})`;
    const matches = run => columns.map(([key]) => run[key]).join(' ').toLowerCase().includes(state.search.trim().toLowerCase());
    const descendants = run => supportsMultiple() ? children.filter(child => child.baselineId === run.id) : [];
    const expanded = run => state.expanded.has(run.id) || (state.search.trim() && !state.collapsed.has(run.id) && descendants(run).some(matches));
    const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${{
      toggle:'<path d="m9 6 6 6-6 6"/>',
      main:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M10 9v12"/>',
      view:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>'
    }[name]}</svg>`;
    const row = run => `<tr data-assessment-row="${run.id}" ${run.baselineId ? `data-assessment-parent="${run.baselineId}"` : ''} class="${run.baselineId ? 'lh-assessment-child' : 'lh-assessment-baseline'}${supportsMultiple() && state.selected.has(run.id) ? ' is-selected' : ''}">
      ${supportsMultiple() ? `<td><input type="checkbox" data-assessment-select="${run.id}" aria-label="Select ${escapeHtml(label(run))}" ${state.selected.has(run.id) ? 'checked' : ''}></td>` : ''}
      ${columns.map(([key]) => `<td>${key === 'name' ? `<span class="lh-assessment-name-cell">${!run.baselineId && descendants(run).length ? `<button class="lh-assessment-toggle" type="button" data-assessment-toggle="${run.id}" aria-expanded="${Boolean(expanded(run))}" aria-label="${expanded(run) ? 'Collapse' : 'Expand'} scenarios for ${escapeHtml(label(run))}">${icon('toggle')}</button>` : ''}<span class="lh-assessment-name">${escapeHtml(run.name)}${supportsMultiple() && run.id === state.main ? `<span class="lh-assessment-main" role="img" tabindex="0" title="This assessment is synced to the dashboard." aria-label="This assessment is synced to the dashboard.">${icon('main')}</span>` : ''}</span></span>` : escapeHtml(String(run[key]))}</td>`).join('')}
      <td><div class="lh-assessment-options">${(supportsMultiple() ? ['view','info'] : ['info']).map(action => `<button class="lh-assessment-icon" type="button" data-assessment-action="${action}" data-assessment-id="${run.id}" aria-label="${action === 'view' ? 'Open dashboard for' : 'View details for'} ${escapeHtml(label(run))}" title="${action === 'view' ? 'Open Dashboard' : 'Details'}">${icon(action)}</button>`).join('')}</div></td>
    </tr>`;
    const rows = () => {
      const visible = runs.filter(run => (!supportsMultiple() || !run.archived) && (matches(run) || descendants(run).some(matches)));
      return visible.length ? visible.map(run => row(run) + (expanded(run) ? descendants(run).filter(child => matches(run) || matches(child)).map(row).join('') : '')).join('')
        : `<tr><td colspan="${supportsMultiple() ? 9 : 8}">No model runs match the filters.</td></tr>`;
    };
    const actions = userType => `${supportsMultiple() ? `<button class="lh-button" type="button" data-assessment-compare ${state.selected.size < 2 ? 'disabled' : ''}>Compare Assessments</button>` : ''}${['jana-admin','admin'].includes(userType) ? '<button class="lh-button primary" type="button" data-assessment-create>Create Assessment</button>' : ''}`;
    const screen = () => `<section class="lh-assessments" aria-label="Assessments">
      <div class="lh-assessment-toolbar"><input class="lh-input" type="search" placeholder="Search Assessment" aria-label="Search Assessment" data-assessment-search value="${escapeHtml(state.search)}"></div>
      <div class="lh-assessment-table-wrap"><table class="lh-assessment-table" aria-label="Model Run Log"><colgroup>${supportsMultiple() ? '<col style="width:3.5%">' : ''}${[19.5,12,9,9,8,11,10].map(width => `<col style="width:${width}%">`).join('')}<col style="width:10%"></colgroup>
        <thead><tr>${supportsMultiple() ? '<th scope="col" aria-label="Select model run"></th>' : ''}${columns.map(([,name]) => `<th scope="col">${name}</th>`).join('')}<th scope="col">Model Options</th></tr></thead><tbody>${rows()}</tbody>
      </table></div>
      <dialog class="lh-assessment-dialog" data-assessment-dialog aria-labelledby="lh-assessment-dialog-title">
        <header><h2 id="lh-assessment-dialog-title"></h2><button type="button" class="lh-button small" data-assessment-close aria-label="Close assessment details">&times;</button></header>
        <div class="lh-assessment-dialog-body"></div><footer></footer>
      </dialog>
    </section>`;
    const createScreen = () => `<section class="lh-screen lh-data-views-list" aria-label="Create Assessment">
      <div class="lh-data-view-breadcrumb"><button class="lh-button" type="button" data-assessment-back>Assessments</button><span>&rsaquo;</span><strong>Create Assessment</strong></div>
      ${[['Pre-Assessment',[['Model Tuning','lof']]],['Baseline Assessment',[['LoF Configuration','lof'],['CoF Configuration','cof'],['Risk Assessment','risk']]],...(supportsMultiple() ? [['Mitigations',[['Mitigations','mitigations']]]] : [])].map(([heading,items]) => `<h2>${heading}</h2><div class="lh-data-view-card-grid">${items.map(([name,destination]) => `<button class="lh-data-view-card" type="button" data-assessment-configure="${destination}"><span>${name}</span></button>`).join('')}</div>`).join('')}
    </section>`;
    function bind(root,host,userType) {
      host.querySelectorAll('[data-assessment-configure]').forEach(button => button.addEventListener('click',() => onConfigure(button.dataset.assessmentConfigure)));
      host.querySelector('[data-assessment-back]')?.addEventListener('click',() => onConfigure('assessments'));
      const table = host.querySelector('.lh-assessment-table');
      if (!table) return;
      const compare = root.querySelector('[data-assessment-compare]');
      const dialog = host.querySelector('[data-assessment-dialog]');
      let returnFocus;
      const refresh = () => { table.querySelector('tbody').innerHTML = rows(); if (compare) compare.disabled = state.selected.size < 2; };
      const visibleColumns = () => [...columns.slice(0,6),...(['jana-admin','admin'].includes(userType) ? [['version','RM Version']] : []),columns[6]];
      const details = run => `<dl>${[...(run.baselineId ? [['baselineName','Baseline Assessment']] : []),...visibleColumns(),['configuration','Configuration']].map(([key,name]) => `<dt>${name}</dt><dd>${escapeHtml(String(run[key]))}</dd>`).join('')}${run.historyRow ? `<dt>Status</dt><dd>${escapeHtml(run.historyRow.status)}</dd>` : ''}</dl>`;
      const scenarioDetails = run => {
        const s = run.scenario;
        return `<div class="lh-assessment-scenario-details"><section><h3>Assessment</h3><dl><dt>Baseline</dt><dd>${escapeHtml(run.baselineName)}</dd></dl><h3>Captured Scope</h3><dl><dt>Asset Selection</dt><dd>${s.scope}</dd><dt>${s.assetLabel}s</dt><dd>${s.assets.map(escapeHtml).join('<br>')}</dd><dt>Filters</dt><dd>All</dd></dl></section>
          <section><h3>${escapeHtml(run.name)}</h3><h4>${s.threat}</h4><strong>${s.attribute}</strong><p>${s.operator} ${s.threshold} &rarr; Replace With ${s.after}</p></section>
          <section><h3>Attribute Changes</h3><table><thead><tr><th>${s.assetLabel}</th><th>Attribute</th><th>Baseline Value</th><th>Scenario Value</th></tr></thead><tbody>${s.changes.map(change => `<tr><td>${escapeHtml(change.asset)}</td><td>${s.attribute}</td><td>${change.before}</td><td>${change.after}</td></tr>`).join('')}</tbody></table></section></div>`;
      };
      const showDialog = (heading,content,source,run) => {
        returnFocus = source;
        dialog.dataset.assessmentId = run?.id || '';
        dialog.querySelector('h2').textContent = heading;
        dialog.querySelector('.lh-assessment-dialog-body').innerHTML = content;
        dialog.querySelector('footer').innerHTML = run && supportsMultiple() ? `${!run.baselineId ? run.id === state.main ? '<span>Main Dashboard</span>' : '<button class="lh-button" type="button" data-assessment-main>Set as Main Dashboard</button>' : ''}<button class="lh-button" type="button" data-assessment-remove>${run.baselineId ? 'Delete Scenario' : 'Archive Assessment'}</button><button class="lh-button primary" type="button" data-assessment-open>Open Dashboard</button>` : '';
        dialog.showModal();
      };
      root.querySelector('[data-assessment-create]')?.addEventListener('click',onCreate);
      compare?.addEventListener('click',() => {
        const selected = entries().filter(run => state.selected.has(run.id));
        if (selected.length < 2) { showToast('Select at least two assessments to compare.'); return; }
        showDialog('Compare Assessments',`<table aria-label="Assessment Comparison"><thead><tr>${visibleColumns().map(([,name]) => `<th scope="col">${name}</th>`).join('')}</tr></thead><tbody>${selected.map(run => `<tr>${visibleColumns().map(([key]) => `<td>${escapeHtml(String(run[key]))}</td>`).join('')}</tr>`).join('')}</tbody></table>`,compare);
      });
      host.querySelector('[data-assessment-search]').addEventListener('input',event => {
        state.search = event.target.value; state.selected.clear(); state.collapsed.clear(); refresh();
      });
      table.addEventListener('change',event => {
        const input = event.target.closest('[data-assessment-select]');
        if (!input || !supportsMultiple()) return;
        if (input.checked) state.selected.add(input.dataset.assessmentSelect); else state.selected.delete(input.dataset.assessmentSelect);
        input.closest('tr').classList.toggle('is-selected',input.checked); compare.disabled = state.selected.size < 2;
      });
      table.addEventListener('click',event => {
        const toggle = event.target.closest('[data-assessment-toggle]');
        if (toggle) {
          const run = runs.find(item => item.id === toggle.dataset.assessmentToggle);
          if (expanded(run)) { state.expanded.delete(run.id); state.collapsed.add(run.id); }
          else { state.expanded.add(run.id); state.collapsed.delete(run.id); }
          refresh(); table.querySelector(`[data-assessment-toggle="${run.id}"]`).focus({preventScroll:true}); return;
        }
        const button = event.target.closest('[data-assessment-action]');
        if (!button) return;
        const run = entries().find(item => item.id === button.dataset.assessmentId);
        if (!run) { showToast('This assessment is no longer available.'); return; }
        if (button.dataset.assessmentAction === 'view' && supportsMultiple()) onDashboard(label(run));
        else showDialog(run.name,run.baselineId ? scenarioDetails(run) : details(run),button,run);
      });
      dialog.querySelector('[data-assessment-close]').addEventListener('click',() => dialog.close());
      dialog.addEventListener('close',() => returnFocus?.focus({preventScroll:true}));
      dialog.querySelector('footer').addEventListener('click',event => {
        if (!supportsMultiple()) { showToast('Historical runs are read-only logs in v27.1.'); return; }
        const run = entries().find(item => item.id === dialog.dataset.assessmentId);
        if (!run) { showToast('This assessment is no longer available.'); return; }
        if (event.target.closest('[data-assessment-main]')) {
          try { localStorage.setItem(storageKey,run.id); }
          catch { showToast('Could not save the main dashboard assessment. The previous setting is unchanged.'); return; }
          state.main = run.id; refresh(); returnFocus = table.querySelector(`[data-assessment-action="info"][data-assessment-id="${run.id}"]`);
          dialog.close(); showToast(`${run.name} is now the main dashboard assessment.`);
        } else if (event.target.closest('[data-assessment-open]')) {
          dialog.close(); onDashboard(label(run));
        } else if (event.target.closest('[data-assessment-remove]')) {
          if (run.id === state.main) { showToast('Set another assessment as the main dashboard before archiving this assessment.'); return; }
          if (!window.confirm(`${run.baselineId ? 'Delete scenario' : 'Archive assessment'} ${run.name}?`)) return;
          if (run.baselineId) children.splice(children.indexOf(run),1); else run.archived = true;
          state.selected.delete(run.id); descendants(run).forEach(child => state.selected.delete(child.id));
          refresh(); returnFocus = host.querySelector('[data-assessment-search]'); dialog.close();
          showToast(`${run.name} ${run.baselineId ? 'deleted' : 'archived'}.`);
        }
      });
    }
    let nextLogId = 1;
    const recordRun = historyRow => runs.unshift({
      id:`log-${nextLogId++}`,name:historyRow.name || historyRow.id,type:'Baseline',
      assets:'Not supplied',year:'Not supplied',forecast:'Not supplied',dataDate:'Not supplied',
      runDate:historyRow.date,version:'Not supplied',configuration:historyRow.config,archived:false,historyRow
    });
    return {screen,actions,bind,createScreen,recordRun,mainLabel:() => label(runs.find(run => run.id === state.main))};
  }
};
