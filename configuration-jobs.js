window.lhConfigurationJobs = {
  create({escapeHtml,showToast,onChange,historyRows,onPhmsaComplete,reportHistory,bindReportHistory,canGenerateReport = () => true,getCurrentUser = () => ''}) {
    const definitions = {
      lrs:{title:'Linear Reference System',description:'Build route reference measures for the current asset selection.',steps:['Validate loaded route data','Build route references','Calculate route measures','Check reference continuity']},
      ds:{title:'Dynamic Segmentation',description:'Segment the current asset selection using route measures and loaded attributes.',steps:['Validate route measures','Locate attribute boundaries','Build dynamic segments','Check segment coverage']},
      'phmsa-report':{title:'Generate PHMSA Report',steps:['Generate report snapshot']}
    };
    const states = new Map(Object.keys(definitions).map(type => [type,{draft:{name:'',notes:''},jobs:[]}]));
    const successfulRuns = () => historyRows.filter(run => run.status === 'Completed');
    const date = value => new Date(value).toLocaleString('en-US');
    let nextId = 1;
    const historyOnly = type => type === 'phmsa-report' && !canGenerateReport();
    const activeJob = type => states.get(type).jobs.find(job => job.status === 'In Progress');
    const finishStep = (type,job) => {
      if (job.status !== 'In Progress') return;
      job.step++;
      job.stepTimes.push(Date.now());
      const done = job.step === definitions[type].steps.length;
      if (done) {
        job.endedAt = Date.now();
        try {
          if (type === 'phmsa-report') onPhmsaComplete(job.sourceRun,new Date(job.endedAt),{generatedBy:job.generatedBy});
          job.status = 'Completed';
        } catch (error) {
          job.status = 'Failed';
          job.error = error.message;
          showToast(`Report generation failed: ${error.message}`);
        }
      } else job.timer = setTimeout(() => finishStep(type,job),1000);
      onChange(type,undefined,done);
    };
    const start = (type,input = {}) => {
      if (historyOnly(type)) throw new Error('Only JANA Admin can generate PHMSA reports.');
      const state = states.get(type);
      if (activeJob(type)) throw new Error('A run is already in progress. Open Progress to review it.');
      const source = type === 'phmsa-report' ? successfulRuns()[0] : null;
      if (type === 'phmsa-report' && !source) throw new Error('Complete a Risk Assessment before generating a report.');
      const name = type === 'phmsa-report' ? 'PHMSA report' : (input.name || '').trim();
      if (!name || name.length > 100) throw new Error('Enter a run name of up to 100 characters.');
      state.draft = {...input,name};
      const job = {
        id:nextId++,name,notes:input.notes || '',status:'In Progress',step:0,
        sourceRun:source ? {...source} : null,
        generatedBy:type === 'phmsa-report' ? getCurrentUser() : '',
        startedAt:Date.now(),endedAt:null,error:'',stepTimes:[]
      };
      state.jobs.unshift(job);
      job.timer = setTimeout(() => finishStep(type,job),type === 'phmsa-report' ? 5000 : 1000);
      onChange(type,type === 'phmsa-report' ? 'comparison' : 'results');
      return job;
    };
    const cancel = type => {
      if (historyOnly(type)) throw new Error('Only JANA Admin can cancel PHMSA report runs.');
      const job = activeJob(type);
      if (!job) return;
      clearTimeout(job.timer);
      job.status = 'Canceled';
      job.endedAt = Date.now();
      onChange(type,undefined,true);
    };
    const configure = type => {
      const {draft} = states.get(type),definition = definitions[type],active = activeJob(type);
      return `<section class="lh-screen lh-configuration-job" aria-label="${definition.title} configuration">
        <form data-configuration-job-form>
          <h2>Configure ${definition.title}</h2><p>${definition.description}</p>
          ${active ? '<p role="status">A run is in progress. <button class="lh-button small" type="button" data-job-view="results">View Progress</button></p>' : ''}
          <fieldset ${active ? 'disabled' : ''}>
            <label>Run name<input class="lh-input" name="name" required maxlength="100" value="${escapeHtml(draft.name)}" autocomplete="off"></label>
            <label>Scope<input class="lh-input" value="Current asset selection" readonly></label>
            <label>Notes (optional)<textarea class="lh-input" name="notes" rows="3">${escapeHtml(draft.notes)}</textarea></label>
          </fieldset>
          <button class="lh-button primary" type="submit" ${active ? 'disabled' : ''}>Run ${definition.title}</button>
        </form>
      </section>`;
    };
    const progress = type => {
      const job = states.get(type).jobs[0],definition = definitions[type];
      if (!job) return `<section class="lh-screen lh-configuration-job"><h2>No run started</h2><p>Configure a ${definition.title} run to view progress.</p><button class="lh-button" type="button" data-job-view="run">Go to Configure</button></section>`;
      return `<section class="lh-screen lh-configuration-job" aria-label="${definition.title} progress">
        <h2>${escapeHtml(job.name)}</h2><p role="status" aria-live="polite">${job.status} &middot; ${job.step} of ${definition.steps.length} steps</p>
        ${job.sourceRun ? `<p>Risk Assessment: ${escapeHtml(job.sourceRun.name || job.sourceRun.id)}</p>` : ''}
        <progress value="${job.step}" max="${definition.steps.length}" aria-label="Run progress"></progress>
        <ol class="lh-configuration-job-steps">${definition.steps.map((step,index) => `<li><span>${step}</span><strong>${index < job.step ? job.status === 'Failed' && index === job.step-1 ? 'Failed' : 'Completed' : index === job.step && job.status === 'In Progress' ? 'In Progress' : job.status === 'Canceled' ? 'Canceled' : 'Not started'}</strong></li>`).join('')}</ol>
        ${job.error ? `<p class="lh-run-field-error" role="alert">${escapeHtml(job.error)}</p>` : ''}
        <div class="lh-configuration-job-actions">${job.status === 'In Progress' ? '<button class="lh-button" type="button" data-job-cancel>Cancel Run</button>' : '<button class="lh-button primary" type="button" data-job-view="comparison">View History</button><button class="lh-button" type="button" data-job-view="run">Back to Configure</button>'}</div>
      </section>`;
    };
    const history = (type,jobs) => {
      return `<section class="lh-screen lh-configuration-job-history" aria-label="${definitions[type].title} run history">
        <div class="lh-assessment-table-wrap"><table class="lh-assessment-table"><thead><tr><th scope="col">Run Name</th><th scope="col">Status</th><th scope="col">Started</th><th scope="col">Finished</th></tr></thead><tbody>${jobs.length ? jobs.map(job => `<tr><td>${escapeHtml(job.name)}</td><td>${job.status}${job.error ? `<p class="lh-run-field-error" role="alert">${escapeHtml(job.error)}</p>` : ''}</td><td>${date(job.startedAt)}</td><td>${job.endedAt ? date(job.endedAt) : '&mdash;'}</td></tr>`).join('') : '<tr><td colspan="4">No runs yet.</td></tr>'}</tbody></table></div>
      </section>`;
    };
    const screen = (type,view) => {
      if (type === 'phmsa-report') {
        const jobs = states.get(type).jobs;
        const canGenerate = canGenerateReport();
        const incomplete = jobs.filter(job => ['Canceled','Failed'].includes(job.status));
        return reportHistory({
          canGenerate,canStart:successfulRuns().length > 0,generating:Boolean(activeJob(type)),
          error:jobs[0]?.status === 'Failed' ? jobs[0].error : ''
        })+(canGenerate && incomplete.length ? `<h2>Other generation attempts</h2>${history(type,incomplete)}` : '');
      }
      if (view === 'run') return configure(type);
      if (view === 'results') return progress(type);
      const jobs = states.get(type).jobs;
      return history(type,jobs);
    };
    const bind = (host,type,view) => {
      if (historyOnly(type)) {
        bindReportHistory(host);
        return;
      }
      host.querySelectorAll('[data-job-view]').forEach(button => button.addEventListener('click',() => onChange(type,button.dataset.jobView)));
      host.querySelector('[data-job-execute]')?.addEventListener('click',() => {
        try { start(type); }
        catch (error) { showToast(error.message); }
      });
      host.querySelector('[data-job-cancel]')?.addEventListener('click',() => cancel(type));
      const form = host.querySelector('[data-configuration-job-form]');
      if (form) {
        const read = () => ({
          name:form.elements.name.value,notes:form.elements.notes.value
        });
        form.addEventListener('input',() => { states.get(type).draft = read(); });
        form.addEventListener('change',() => { states.get(type).draft = read(); });
        form.addEventListener('submit',event => {
          event.preventDefault();
          if (!form.reportValidity()) return;
          try { start(type,read()); }
          catch (error) { showToast(error.message); }
        });
      }
      if (type === 'phmsa-report') bindReportHistory(host);
    };
    return {screen,bind,start,cancel};
  }
};
