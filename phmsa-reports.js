window.lhPhmsaReports = {
  create({escapeHtml,showToast,historyRows}) {
    const reports = [];
    const recordedGenerations = new Map();
    const operators = ['Aurora Gas','Demo Operator 2','Demo Operator 3'];
    const formatDate = date => new Intl.DateTimeFormat('en-US',{
      month:'2-digit',day:'2-digit',year:'numeric',hour:'numeric',minute:'2-digit'
    }).format(date);
    let nextId = 1;
    let search = '';
    let activeReport = null;
    let selectedOperators = [];
    const recordBaseline = (run,generatedAt,options = {}) => {
      if (run.status !== 'Completed') return;
      const timestamp = generatedAt.getTime();
      if (!Number.isFinite(timestamp)) throw new Error('PHMSA baseline generation date is invalid.');
      const generations = recordedGenerations.get(run) || new Set();
      if (generations.has(timestamp)) return;
      generations.add(timestamp);
      recordedGenerations.set(run,generations);
      reports.unshift({
        id:nextId++,name:run.name || run.id,riskRunDate:run.date,
        generatedAt:timestamp,generatedDate:formatDate(generatedAt),
        reportName:options.reportName || '',operators:[...(options.operators || [])]
      });
      reports.sort((a,b) => b.generatedAt-a.generatedAt || b.id-a.id);
    };
    historyRows.filter(run => run.phmsaGeneratedAt).forEach(run => recordBaseline(run,new Date(run.phmsaGeneratedAt)));
    const rows = () => {
      const visible = reports.filter(report => [report.name,report.reportName,report.riskRunDate,report.generatedDate].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
      return visible.length ? visible.map(report => `<tr data-phmsa-report-row="${report.id}">
        <td class="lh-assessment-baseline"><span class="lh-assessment-name">${escapeHtml(report.name)}</span>${report.reportName ? `<small>Report: ${escapeHtml(report.reportName)}</small>` : ''}</td>
        <td>${escapeHtml(report.riskRunDate)}</td><td>${escapeHtml(report.generatedDate)}</td>
        <td><button class="lh-button" type="button" data-phmsa-export="${report.id}" aria-label="Export PHMSA report for ${escapeHtml(report.name)}">Export</button></td>
      </tr>`).join('') : '<tr><td colspan="4">No generated PHMSA reports match the search.</td></tr>';
    };
    const screen = () => `<section class="lh-assessments lh-phmsa-report" aria-label="PHMSA report history">
      <div class="lh-assessment-toolbar">
        <div class="lh-phmsa-report-notice"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 11v7m0-12v2"/></svg><span>The values presented in this report are subject to verification. Please consult with JANA prior to making any decisions based on this information.</span></div>
        <input class="lh-input" type="search" placeholder="Search reports" aria-label="Search PHMSA reports" data-phmsa-report-search value="${escapeHtml(search)}">
      </div>
      <div class="lh-assessment-table-wrap"><table class="lh-assessment-table lh-phmsa-report-table" aria-label="Generated PHMSA reports">
        <colgroup><col style="width:32%"><col style="width:26%"><col style="width:28%"><col style="width:14%"></colgroup>
        <thead><tr><th scope="col">Model Run Name</th><th scope="col">Risk Run Date</th><th scope="col">PHMSA Baseline Generated</th><th scope="col">Export</th></tr></thead>
        <tbody>${rows()}</tbody>
      </table></div>
      <dialog class="lh-assessment-dialog lh-phmsa-export-dialog" data-phmsa-export-dialog aria-labelledby="lh-phmsa-export-title">
        <form>
          <header><h2 id="lh-phmsa-export-title">Export PHMSA Report</h2></header>
          <div class="lh-assessment-dialog-body">
            <dl data-phmsa-export-context></dl>
            <fieldset><legend>Operators</legend><p>Select the operators to include in this report.</p>
              ${operators.map((name,index) => `<label><input type="checkbox" data-phmsa-export-operator="${index}">${escapeHtml(name)}</label>`).join('')}
            </fieldset>
            <p class="lh-run-field-error" data-phmsa-export-error role="alert" hidden>Select at least one operator to export.</p>
          </div>
          <footer><button class="lh-button" type="button" data-phmsa-export-cancel>Cancel</button><button class="lh-button primary" type="submit">Confirm</button></footer>
        </form>
      </dialog>
    </section>`;
    const bind = host => {
      const table = host.querySelector('.lh-phmsa-report-table');
      const dialog = host.querySelector('[data-phmsa-export-dialog]');
      const error = dialog.querySelector('[data-phmsa-export-error]');
      const controls = [...dialog.querySelectorAll('[data-phmsa-export-operator]')];
      let returnFocus;
      const open = report => {
        activeReport = report;
        dialog.querySelector('[data-phmsa-export-context]').innerHTML = [
          ['Model Run Name',report.name],['Risk Run Date',report.riskRunDate],['PHMSA Baseline Generated',report.generatedDate]
        ].map(([label,value]) => `<dt>${label}</dt><dd>${escapeHtml(value)}</dd>`).join('');
        controls.forEach(input => { input.checked = selectedOperators.includes(Number(input.dataset.phmsaExportOperator)); });
        dialog.showModal();
        controls[0].focus();
      };
      host.querySelector('[data-phmsa-report-search]').addEventListener('input',event => {
        search = event.target.value;
        table.querySelector('tbody').innerHTML = rows();
      });
      table.addEventListener('click',event => {
        const button = event.target.closest('[data-phmsa-export]');
        if (!button) return;
        const report = reports.find(item => item.id === Number(button.dataset.phmsaExport));
        if (!report) { showToast('This PHMSA report is no longer available.'); return; }
        returnFocus = button;
        selectedOperators = report.operators.map(name => operators.indexOf(name)).filter(index => index >= 0);
        error.hidden = true;
        open(report);
      });
      controls.forEach(input => input.addEventListener('change',() => {
        selectedOperators = controls.filter(item => item.checked).map(item => Number(item.dataset.phmsaExportOperator));
        if (selectedOperators.length) error.hidden = true;
      }));
      dialog.querySelector('[data-phmsa-export-cancel]').addEventListener('click',() => dialog.close());
      dialog.addEventListener('close',() => {
        activeReport = null;
        selectedOperators = [];
        (returnFocus || host.querySelector('[data-phmsa-report-search]')).focus({preventScroll:true});
      });
      dialog.querySelector('form').addEventListener('submit',event => {
        event.preventDefault();
        if (!selectedOperators.length) {
          error.hidden = false;
          controls[0].focus();
          return;
        }
        const reportName = activeReport.name;
        const selectedNames = selectedOperators.map(index => operators[index]).join(', ');
        dialog.close();
        showToast(`PHMSA export for ${reportName} (${selectedNames}) is not implemented in this prototype. No report was generated.`);
      });
      if (activeReport) {
        returnFocus = table.querySelector(`[data-phmsa-export="${activeReport.id}"]`);
        open(activeReport);
      }
    };
    return {screen,bind,recordBaseline,operators};
  }
};
