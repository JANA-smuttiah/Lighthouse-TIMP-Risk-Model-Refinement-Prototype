(function (root) {
  'use strict';
  const threatGroups = [
    ['External Corrosion',['External Corrosion']],
    ['Internal Corrosion',['Internal Corrosion']],
    ['Stress Corrosion Cracking',['Stress Corrosion Cracking']],
    ['Manufacturing Defect',['Manufacturing Defect','Seam Weld']],
    ['Welding/Fabrication',['Bend','Construction Defect','Girth Weld','Sleeve']],
    ['Equipment',['Coupling','Flange','Valve Equipment Failure']],
    ['Third Party/Mechanical Damage',['Excavation','Latent Damage','Vandalism']],
    ['Incorrect Operation Procedure',['Incorrect Operation','Incorrect Valve Operation']],
    ['Weather Related and Outside Force',['Blasting','External Valve Interference','Flood','Frost Heave','Landslide','Land Vehicle','Lightning','Other Load','Seismic Activity','Subsidence','Watercraft']]
  ];
  const number = (value,label) => {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) throw new Error(`Invalid risk export value: ${label}.`);
    return value;
  };
  const same = (a,b) => Math.abs(a-b) <= Math.max(1,Math.abs(a),Math.abs(b))*1e-9;
  const band = risk => risk < 500 ? 0 : risk < 5000 ? 1 : 2;
  const sum = values => values.reduce((total,value) => total+value,0);
  const mergeRanges = ranges => {
    const merged = [];
    ranges.map(({from,to}) => ({from,to})).sort((a,b) => a.from-b.from).forEach(range => {
      if (!Number.isFinite(range.from) || !Number.isFinite(range.to) || range.to <= range.from) throw new Error('Invalid risk measure range.');
      const previous = merged.at(-1);
      if (previous && range.from <= previous.to) previous.to = Math.max(previous.to,range.to);
      else merged.push(range);
    });
    return merged;
  };
  function create(data) {
    if (!data || !Array.isArray(data.routes) || !Array.isArray(data.segments)) throw new Error('The supplied risk export dataset could not be loaded.');
    const fields = data.fields;
    const assigned = threatGroups.flatMap(([,names]) => names);
    if (new Set(assigned).size !== assigned.length || fields.threats.some(name => !assigned.includes(name)) || assigned.some(name => !fields.threats.includes(name))) throw new Error('The prototype threat mapping does not cover the supplied subthreats exactly once.');
    const indices = threatGroups.map(([,names]) => names.map(name => fields.threats.indexOf(name)));
    const normalize = (raw,segment) => {
      const row = {...raw};
      if (!row.name || typeof row.name !== 'string') throw new Error('A risk export route name is missing.');
      ['lengthFeet','lengthMiles','risk'].forEach(key => number(row[key],`${row.name}: ${key}`));
      if (![row.from,row.to].every(Number.isFinite)) throw new Error(`Invalid risk export measures for ${row.name}.`);
      if (row.to <= row.from) throw new Error(`Invalid risk export bounds for ${row.name}.`);
      for (const key of ['threats','consequences','releases','outcomes']) {
        if (!Array.isArray(row[key]) || row[key].length !== fields[key].length) throw new Error(`Incomplete ${key} export for ${row.name}.`);
        row[key].forEach(value => number(value,`${row.name}: ${key}`));
        if (!same(sum(row[key]),row.risk)) throw new Error(`The ${key} export does not reconcile for ${row.name}.`);
      }
      row.threatGroups = indices.map(group => sum(group.map(index => row.threats[index])));
      row.system = row.name.split(' Pr-')[0];
      row.band = band(row.risk);
      if (segment && (!Array.isArray(row.attributes) || row.attributes.length !== fields.attributes.length)) throw new Error(`Incomplete pipeline attributes for ${row.name}.`);
      return row;
    };
    const routes = data.routes.map(row => normalize(row,false));
    const byName = new Map(routes.map(row => [row.name,row]));
    if (byName.size !== routes.length) throw new Error('Duplicate route summary in the risk exports.');
    const segments = data.segments.map(row => normalize(row,true));
    const byRoute = new Map();
    const keys = new Set();
    segments.forEach(row => {
      const route = byName.get(row.name);
      const key = JSON.stringify([row.name,row.from,row.to]);
      if (!route || row.from < route.from || row.to > route.to || keys.has(key)) throw new Error(`Invalid or duplicate segment for ${row.name}.`);
      keys.add(key);
      if (!byRoute.has(row.name)) byRoute.set(row.name,[]);
      byRoute.get(row.name).push(row);
    });
    byRoute.forEach((rows,name) => {
      rows.sort((a,b) => a.from-b.from);
      const route = byName.get(name);
      if (!same(rows[0].from,route.from) || !same(rows.at(-1).to,route.to) || rows.some((row,index) => index && !same(rows[index-1].to,row.from))) throw new Error(`Incomplete or overlapping segment coverage for ${name}.`);
      for (const key of ['threats','consequences','releases','outcomes']) {
        if (fields[key].some((_,index) => !same(sum(rows.map(row => row[key][index])),route[key][index]))) throw new Error(`Segment ${key} do not reconcile with the route summary for ${name}.`);
      }
    });
    const clip = (row,from,to) => {
      const ratio = (to-from)/(row.to-row.from);
      const clipped = {...row,sourceFrom:row.from,sourceTo:row.to,sourceRisk:row.risk,from,to,risk:row.risk*ratio,lengthFeet:row.lengthFeet*ratio,lengthMiles:row.lengthMiles*ratio};
      for (const key of ['threats','threatGroups','consequences','releases','outcomes']) clipped[key] = row[key].map(value => value*ratio);
      return clipped;
    };
    const aggregate = (route,rows) => {
      const result = {...route,risk:sum(rows.map(row => row.risk)),lengthFeet:sum(rows.map(row => row.to-row.from)),lengthMiles:sum(rows.map(row => row.lengthMiles)),from:rows[0].from,to:rows.at(-1).to};
      for (const key of ['threats','threatGroups','consequences','releases','outcomes']) result[key] = route[key].map((_,index) => sum(rows.map(row => row[key][index])));
      return result;
    };
    const scope = (filters = {},routeName = '',system = '') => {
      const requested = (filters.ranges || []).filter(range => range.route);
      const category = Boolean(filters.consequenceArea || filters.classLocation || (filters.riskLevel !== undefined && filters.riskLevel !== ''));
      const selectedRoutes = [],selectedSegments = [],missingDetails = [];
      let estimated = false;
      routes.forEach(route => {
        if ((routeName && route.name !== routeName) || (system && route.system !== system)) return;
        const ranges = mergeRanges(requested.length ? requested.filter(range => range.route === route.name) : [{from:route.from,to:route.to}]);
        if (!ranges.length) return;
        const full = ranges.length === 1 && ranges[0].from <= route.from && ranges[0].to >= route.to;
        const detail = byRoute.get(route.name);
        if (!detail) {
          if (category || !full) missingDetails.push(route.name);
          else selectedRoutes.push(route);
          return;
        }
        const rows = detail.flatMap(row => {
          if ((filters.consequenceArea && row.consequenceArea !== filters.consequenceArea)
            || (filters.classLocation && row.classLocation !== filters.classLocation)
            || (filters.riskLevel !== undefined && filters.riskLevel !== '' && String(row.band) !== String(filters.riskLevel))) return [];
          return ranges.flatMap(range => {
            const from = Math.max(row.from,range.from),to = Math.min(row.to,range.to);
            if (to <= from) return [];
            if (from !== row.from || to !== row.to) estimated = true;
            return [clip(row,from,to)];
          });
        });
        selectedSegments.push(...rows);
        if (rows.length) selectedRoutes.push(!category && full ? route : aggregate(route,rows));
      });
      return {routes:selectedRoutes,segments:selectedSegments,missingDetails,estimated};
    };
    const columns = group => group === 'Threat' ? threatGroups.map(([name]) => name) : fields[{
      Subthreat:'threats',Consequence:'consequences','Release Type':'releases','Outcome Scenario':'outcomes',Attributes:'attributes'
    }[group]] || [];
    const values = (row,group) => row[{
      Threat:'threatGroups',Subthreat:'threats',Consequence:'consequences','Release Type':'releases','Outcome Scenario':'outcomes',Attributes:'attributes'
    }[group]] || [];
    return {routes,segments,byName,byRoute,fields,scope,columns,values,threatGroups,band};
  }
  const api = {create,threatGroups};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.lhRiskResults = create(root.lhRiskExportData);
})(typeof window === 'undefined' ? globalThis : window);
