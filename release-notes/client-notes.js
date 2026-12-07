window.lhClientReleaseNotes = {
  version:'26.4.0',
  audience:'Client release notes',
  date:'Document updated November 24, 2026',
  source:'JANA-Release-Notes_TIMP_V26.4.pdf',
  sections:[
    {id:'overview',title:'Release Overview',paragraphs:[
      'Lighthouse TIMP 26.4.0 makes pipeline data easier to find, allows earlier review of published risk results during validation, and improves exports for reporting.',
      'The reorganized Data Views separates loaded pipeline data, risk assessment results, and the inputs used to calculate them. Published LoF and CoF results can be reviewed before the full Risk Assessment is finalized.',
      'For questions, contact your Client Experience Manager or Account Manager.'
    ]},
    {id:'enhancements',title:'Enhancements',groups:[
      {title:'Reorganized Data Views',items:[
        'A dedicated Loaded Data tab provides access to pipeline data.',
        'Risk Results is organized into Risk Assessment and Risk Input sections.',
        'Views show results as they become available and explain pending data or results.'
      ]},
      {title:'Earlier LoF and CoF Results During Validation',items:[
        'Dedicated CoF result views complement the existing LoF result views.',
        'Published LoF and CoF results are available before the full assessment is finalized.',
        'CoF results support environments with or without baseline data.'
      ]},
      {title:'Data Export Improvements',items:[
        'Large CSV exports run in the background so users can continue working.',
        'Export status and download controls support progress tracking and file retrieval.'
      ]},
      {title:'Route Navigation and Usability Improvements',items:[
        'Opening a specific route from a dashboard or data table applies its route filter automatically.',
        'What-If Scenario processing displays a loading message.',
        'The Lighthouse TIMP User Guide is accessible from the profile menu.'
      ]}
    ]},
    {id:'fixes',title:'Bug Fixes',groups:[
      {title:'Risk Results and Visualization',items:[
        'Corrected Current State errors when switching between graphs and data tables with Risk Density enabled.',
        'Resolved intermittent Current State map display issues during risk map-layer publication.',
        'Corrected chart loading, hover details, and tooltips, including Risk by Threat and Risk Forecast.'
      ]},
      {title:'Data Views, Filters, and Maps',items:[
        'Corrected Risk Segments table loading, numeric and length sorting and aggregation, and grouped rows containing blank values.',
        'Corrected system-name and blank-value filters, and map loading with combined numeric or date filters.',
        'Corrected route filtering and zoom in Consequence Area and Class Location.',
        'Corrected Color By Value for source-data attributes and removed an incorrect Others map-legend entry.'
      ]},
      {title:'What-If Scenarios',items:[
        'Corrected scenario status refresh and unexpected filter changes during processing.',
        'Corrected threat attribute availability and refresh after resetting a threat.',
        'Corrected duplicate map entries, saved-state details errors, and scenario deletion on rerun.'
      ]},
      {title:'Data and PHMSA Exports',items:[
        'Exports respect the selected System Scope.',
        'Corrected export failures after navigation and for read-only users with export access.',
        'Corrected PHMSA report export failures involving fields marked Not Applicable.'
      ]}
    ]},
    {id:'known-issues',title:'Known Issues',paragraphs:[
      'Very large or complex datasets may take longer to load in Data Views or to export as CSV. Large exports are prepared in the background so users can continue working.'
    ]},
    {id:'requirements',title:'System Requirements',paragraphs:[
      'Lighthouse TIMP components are hosted on Microsoft Azure. The source document recommends the following end-user workstation settings.'
    ],groups:[
      {title:'Workstation',items:['RAM: minimum 2 GB; recommended 4 GB.','CPU: minimum dual core; recommended four cores.']},
      {title:'Browsers',items:['Latest stable Google Chrome or Microsoft Edge.']},
      {title:'Display at 100% Scale',items:['1920 x 1080 (recommended).','2560 x 1440.']}
    ]},
    {id:'product',title:'About Lighthouse TIMP',paragraphs:[
      'JANA provides integrity management software that combines engineering and industry experience to support asset visibility, decision-making, and risk management.',
      'Lighthouse TIMP supports Transmission Integrity Management Programs and PHMSA Mega Rule compliance. It presents transmission-asset risk information in charts, tables, and maps to support mitigation priorities and operations planning.'
    ]},
    {id:'contact',title:'Contact',details:[
      ['Website','JANAcorporation.com'],
      ['Email','support@JANAcorporation.com'],
      ['Phone','(905) 726-8550'],
      ['Corporate Head Office','1-305 Industrial Parkway South, Aurora, ON L4G 6X7']
    ]}
  ]
};
