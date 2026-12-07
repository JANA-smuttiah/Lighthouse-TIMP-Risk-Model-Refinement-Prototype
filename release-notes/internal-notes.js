window.lhInternalReleaseNotes = {
  version:'26.4.0',
  audience:'JANA Operations / Internal',
  date:'Release date: November 30, 2026',
  source:'Lighthouse TIMP - Version 26.4 - Internal Release Note',
  sections:[
    {id:'overview',title:'Release Overview',paragraphs:[
      'Lighthouse TIMP 26.4.0 introduces Phase 1 of Risk Model Refinement Online. JANA Operations can configure and initiate Data Load, independent LoF and CoF runs, and full Risk Assessments in Lighthouse TIMP, with progress, available results, and run history.',
      'Data Load initiation moves from the Azure portal into Lighthouse TIMP; Risk Assessment execution moves from Swagger. This builds on the independent LoF foundation introduced in 26.3.',
      'The release also reorganizes Data Views, adds Microsoft Teams run notifications, and improves processing, exports, and release validation.'
    ]},
    {id:'details',title:'Release Details',details:[
      ['Version','26.4.0'],
      ['Release Date','November 30, 2026'],
      ['Internal Environments','Dev / QA / STG / Training / Demo / Test01 / Test02'],
      ['Contact','Lighthouse TIMP Product Team (Shaki Muttiah)']
    ]},
    {id:'highlights',title:'Key Highlights',groups:[
      {title:'Software Application',items:[
        'Data Load: review the configured transfer, start a full load, monitor tables, inspect failures, and access loaded data and history.',
        'LoF: upload and validate JSON, execute independently, track threat-model progress, and review published segment and factor results.',
        'CoF: prepare input data, validate JSON, execute independently, and monitor all eight consequence scenarios.',
        'Risk Assessment: validate RiskModelConfig, start automatic preparation and execution, then review results and history.',
        'Data Views separates Loaded Data, Risk Results, and Factors. Assessment outputs and risk inputs have separate headings; Factors is available to JANA Admin.',
        'Microsoft Teams notifications identify the environment and run, include links to Lighthouse TIMP, and cover start, progress, completion, and failure.'
      ]},
      {title:'Risk Model',items:[
        'Standalone CoF has dedicated configuration, permissions, execution, status tracking, logs, and result views.',
        'The release scope includes concurrent LoF and CoF processing and containerized execution.',
        'Successful assessments publish validated linear and point-asset results linked to their run and configuration. Failed, canceled, or incomplete attempts leave the last successful results active.'
      ]},
      {title:'Platform and Release Readiness',items:[
        '.NET 10 project and dependency alignment, ADF transfer setup in Dev and QA, and expanded workflow QA coverage.',
        'GIS upgrade work targets ArcGIS Enterprise 12.1 and ArcGIS Pro 3.7; deployment completion must be confirmed for each environment.'
      ]}
    ]},
    {id:'enhancements',title:'Improvements / Enhancements',groups:[
      {title:'Data Load',items:[
        'Review the environment-configured Analysis Server source, Lighthouse target, and full-load table scope. Confirmation records the name and reason.',
        'Monitor total and per-table progress, runtime, and row counts; inspect failed-table diagnostics and cancel active transfers.',
        'Browse sortable, paginated history with configurable columns and find tables in the searchable Loaded Data catalog.'
      ]},
      {title:'LoF and CoF Runs',items:[
        'Name the run, provide a reason, upload or replace JSON, validate it, and review Check Summary before launch.',
        'Track LoF across 28 threat models, including publication of factor tables and segment results.',
        'Track CoF preparation start time and eight scenarios: pinhole, medium leak, large leak, and rupture, each with and without ignition.',
        'Distinguish completed, failed, and incomplete runs. Search and export available tables; sort and page history and download its configuration JSON.'
      ]},
      {title:'Risk Assessment',items:[
        'One Run action starts preparation runbooks, performs cleanup when needed, and starts execution after preparation succeeds.',
        'Follow ordered progress stages and stage-specific errors, cancel active processing, or retry after reviewing configuration. Retrying creates a new history record without deleting the original.',
        'Review publication metadata and download the configuration used by a specific run. Skip Structures Sync is available where applicable.'
      ]},
      {title:'Data Views, Exports, and Navigation',items:[
        'Show published results as each workflow completes and identify missing prerequisites in empty states.',
        'Risk Assessment contains LoF, CoF, segment, and structure outputs; Risk Input contains input-asset views.',
        'Process large CSV exports in background jobs with status and download controls.',
        'Apply route filters automatically, show contextual What-If loading text, and provide profile-menu access to the User Guide.'
      ]},
      {title:'Execution, Preparation, and Resilience',items:[
        'Prepare standalone CoF input, asset geometry, and nearby structures; support result views with or without baseline data.',
        'Parallelize eligible base-risk calculations and overlap GIS container work with cache preparation.',
        'Refactor asset calculation group creation to reduce nested work and excessive logging.',
        'Use retries, bounded concurrency, and exponential backoff with jitter for transient database and RiskModel API failures.',
        'Resolve environment-specific RiskModel endpoints through application settings.'
      ]},
      {title:'Deployment and QA',items:[
        'Align .NET 10 and NuGet compatibility, remove unused geodatabase validation routines, and correct feature-flag defaults.',
        'Set up ADF in Dev, correct QA configuration, and validate the QA Web API deployment template.',
        'Expand coverage for permissions, configuration, progress, cancellation, history, publication, and first load on a fresh install.',
        'Compare online CoF output against offline output and benchmark containerized LoF and CoF against the existing implementation.'
      ]}
    ]},
    {id:'fixes',title:'Bug Fixes',groups:[
      {title:'Software Application',items:[
        'Data Load: corrected missing transfer details, duplicate names, overlapping transfers, diagnostics, cancellation state, run IDs, date formatting, history order, and runtime displays.',
        'LoF, CoF, and Risk Assessment: corrected upload and confirmation, run details, progress, History responsiveness, and failure/resource-health messaging.',
        'Data Views and maps: corrected Risk Segments loading, grouping with nulls, numeric/length sorting and aggregation, filtering, route zoom, Color By Value, and precision. Pivot Mode is hidden.',
        'What-If and Risk Management: corrected status and filters, saved-state details, threat attributes, duplicate map entries, and scenario deletion on rerun.',
        'Corrected Risk Density graph/table switching errors and chart loading, hover, spacing, and tooltips.',
        'Exports: corrected read-only access, navigation-related failures, selected-scope exports, and PHMSA exports.',
        'Addressed an account sign-in issue after the South Jersey Gas upgrade.'
      ]},
      {title:'Risk Model',items:[
        'Addressed the CalculationGroupCode index issue and asynchronous LoF/CoF progress tracking.',
        'Addressed intermittent Current State errors during risk map-layer publication.'
      ]},
      {title:'Process',items:[
        'Corrected smoke-test tags and version-display checks.',
        'Updated regression automation for Data Views, WIS, OHCA flags, LoF Results population, selected-threat pinning, and LoF SQL persistence.'
      ]}
    ]},
    {id:'limitations',title:'Known Issues / Limitations',groups:[
      {title:'Software Application',items:[
        'Phase 1 execution of Data Load, standalone LoF/CoF, and full Risk Assessments is restricted to JANA Admin. Factors is also admin-only; other views follow their permissions.',
        'Only full Data Loads are supported. Source and target are environment-defined; table-group and individual-table selection are later-phase work. An active Risk Assessment blocks a new Data Load.',
        'Native LoF, CoF, and full Risk Assessment comparisons are outside Phase 1.'
      ]},
      {title:'Risk Model',items:[
        'Standalone CoF requires CoF Data Preparation. Last Ran records when the latest attempt started, not confirmation of success.',
        'Large-dataset benchmark results and client-scale performance thresholds remain pending confirmation.'
      ]},
      {title:'Process',items:[
        'Teams run updates require a configured destination per workflow. Delivery failures are recorded independently of the run outcome.',
        'Confirm environment promotion and GIS upgrade completion before circulation. Jira scope and acceptance criteria do not establish final ticket status or deployment evidence.'
      ]}
    ]}
  ]
};
