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
window.lhClientReleaseArchive = [
  window.lhClientReleaseNotes,
{
  "version": "26.3.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V26.3.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA is a trusted provider of integrity management software. Our solutions combine rigorous engineering with practical industry insight to help North American natural gas utilities improve visibility of their assets, strengthen decision-making, and manage risk. We are committed to maintaining high standards of quality, security, and product reliability while continuously evolving our software platform to meet the needs of a changing operational landscape."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 26.3. This version expands risk visualization capabilities, improves access to LoF results during validation, and strengthens the consistency and usability of WIS, Data Views, maps, filters, and export outputs. The release introduces Risk by Pipeline Length, Risk by System, Risk Forecast, and Risk by Route experiences. These visualizations make it easier to review risk distributions, compare baseline and What-If Scenario results, focus on selected threats, and export information for validation and reporting. Clients can also review LoF results earlier in the validation cycle, providing greater visibility into intermediate analytical outputs before the full risk assessment is finalized. For further information or questions, please contact your Client Experience Manager or Account Manager."
      ],
      "groups": [
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "Risk Visualization Enhancements",
          "items": [
            "Added Risk by Pipeline Length and Risk by System charts to provide new views of risk distribution.",
            "Added Risk Forecast to support review of projected risk by threat and total risk.",
            "Added Risk by Route to support route-level comparison, sorting, filtering, and navigation to the Linear Reference Chart.",
            "Added configurable legends, hover details, and threat filtering across the new chart experiences.",
            "Added PNG and CSV export capabilities for chart review, validation, and reporting."
          ]
        },
        {
          "title": "Earlier LoF Results During Validation",
          "items": [
            "Added a dedicated LoF Results Data View so LoF outputs can be reviewed before the complete risk assessment is",
            "finalized.",
            "Added support for reviewing LoF results with or without baseline data.",
            "Added a Failures column to improve visibility into records requiring further review.",
            "Improved alignment between LoF values displayed in Lighthouse and the corresponding assessment resultsed."
          ]
        },
        {
          "title": "WIS Comparison Improvements",
          "items": [
            "Added baseline and WIS comparison support to the new risk charts.",
            "Improved comparison legends and placement to make scenario results easier to interpret.",
            "Improved WIS map behavior and numeric attribute selection.",
            "Improved hover details for Risk by Route while using comparison mode."
          ]
        },
        {
          "title": "Data View and Usability Improvements",
          "items": [
            "Improved Data View loading when working with a large number of selected routes.",
            "Improved decimal precision, route-distance filtering, and numeric presentation.",
            "Improved consistency between Data Tables and map legends, including PIR values.",
            "Standardized application labels, capitalization, units, and punctuation."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Risk Results and Validation",
          "items": [
            "Improved consistency of calculated risk results across validated deployments.",
            "Corrected the Class 3 Location calculation in the offline Class Location process.",
            "Corrected LoF Results values and Risk Model filtering to improve validation accuracy."
          ]
        },
        {
          "title": "UI and Visualization",
          "items": [
            "Resolved Color By Value issues affecting attribute sorting, dates, null values, and range-based coloring.",
            "Fixed exported chart colors so they match the displayed visualization.",
            "Resolved WIS legend, map-layer, modal, and comparison-mode inconsistencies.",
            "Corrected formatting, button alignment, route-name visibility, System Scope profile handling, and default filter behavior."
          ]
        },
        {
          "title": "Known Issues",
          "items": [
            "Clients with very large or complex datasets may require additional time when loading Data Views, generating WIS comparisons, or exporting results."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "26.2.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V26.2.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA is a trusted provider of integrity management software. Our solutions combine rigorous engineering with practical industry insight to help North American natural gas utilities improve visibility of their assets, strengthen decision-making, and manage risk. We are committed to maintaining high standards of quality, security, and product reliability while continuously evolving our software platform to meet the needs of a changing operational landscape."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 26.2. This version focuses on improving the user experience across Risk Management, Data Views, What-If Scenarios, exports, PHMSA reporting, map interactions, and chart-based analysis. This release includes new Platform UI chart enhancements, improved Risk by Threat and Risk by Consequence visualizations, expanded chart export and comparison capabilities, Data View usability improvements, Color By Value enhancements, WIS workflow updates, export reliability improvements, and several important bug fixes affecting maps, filters, reporting outputs, and user permissions. Overall, v26.2 strengthens analytical clarity, improves workflow consistency, and enhances the reliability of key user-facing review, validation, and reporting activities within Lighthouse TIMP. For further information or any questions, please contact your Client Experience Manager or Account Manager."
      ],
      "groups": [
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "Risk Management Chart Updates",
          "items": [
            "Added updated Risk by Threat chart functionality with Threat Category as the default grouping.",
            "Added configurable grouping, view, and sort controls for Risk by Threat charts.",
            "Added export options for Risk by Threat charts.",
            "Added What-If Scenario comparison support for Risk by Threat charts.",
            "Added updated Risk by Consequence chart functionality.",
            "Added sorting and export controls for Risk by Consequence charts.",
            "Added What-If Scenario comparison support for Risk by Consequence charts. These updates improve how users review, compare, and export risk results directly from the Risk Management interface."
          ]
        },
        {
          "title": "Data Views & Table Usability Improvements",
          "items": [
            "Added search functionality to the Columns panel for selected Data Views.",
            "Improved visibility of default, new, and updated attributes within selected Data Views.",
            "Improved filtering, sorting, row grouping, aggregation, column pinning, and column reordering behavior across applicable tables.",
            "Improved numeric formatting for From Measure, To Measure, Length, wall thickness, risk values, and scientific notation displays.",
            "Improved date handling, timezone consistency, calendar clearing behavior, and exported date difference rounding.",
            "Improved null-value display and handling across relevant Data Views and attributes.",
            "Updated the System Scope tree so categories are minimized by default when loaded. These updates improve data review efficiency and provide a more consistent table experience across Risk Management workflows."
          ]
        },
        {
          "title": "Color By Value & Threshold Improvements",
          "items": [
            "Added reset behavior for the Customize Colours modal.",
            "Improved Color By Value support for new and updated attributes.",
            "Improved color palette selection and threshold range handling.",
            "Added support for adding and removing threshold ranges.",
            "Improved risk threshold displays, including default threshold values, risk density thresholds, and actual numeric range visibility.",
            "Improved text contrast when Color By Value is applied.",
            "Improved Color By Value behavior for date and null attributes. These improvements make Color By Value configuration clearer, more flexible, and easier to validate."
          ]
        },
        {
          "title": "Export & PHMSA Reporting Improvements",
          "items": [
            "Added export confirmation messaging.",
            "Improved entire dataset export behavior from the Data Table page.",
            "Improved exported file titles, attribute columns, and formatting consistency.",
            "Improved Review Data for Export attribute visibility.",
            "Improved PHMSA report generation and download behavior while users navigate through the application.",
            "Improved PHMSA report naming convention validation.",
            "Added a disclaimer banner near the top of the Draft DOT PHMSA Annual Report page.",
            "Expanded validation coverage across PHMSA Parts A, B, B1, D, H, I, J, K, L, Q, and R. These updates improve reporting reliability and reduce friction during export and PHMSA review workflows."
          ]
        },
        {
          "title": "What-If Scenario Improvements",
          "items": [
            "Improved WIS dropdown behavior so attributes display uniquely and relevant null options are available.",
            "Added searchable Threat dropdown behavior under New Scenario.",
            "Improved WIS support for new and updated attributes in scenario creation and re-run workflows.",
            "Added prevention for running multiple WIS scenarios on the same saved state.",
            "Improved behavior so users can only re-run or discard unpublished scenarios where applicable.",
            "Improved WIS confirmation messaging after clicking Run Scenario.",
            "Improved WIS export behavior from the Threat tab.",
            "Improved WIS map-layer behavior and scenario risk display consistency. These updates improve WIS usability, reduce duplicate-run confusion, and provide a more reliable scenario review experience."
          ]
        },
        {
          "title": "Map, Navigation & UI Refinements",
          "items": [
            "Improved map legend placement so legends display within the map area.",
            "Improved map legend display for Boolean values.",
            "Improved default view behavior so Map displays as the default option where applicable.",
            "Improved HCA/MCA sorting behavior.",
            "Improved PIR value visibility on the HCA/MCA page.",
            "Improved OHCA Data View responsiveness and display stability.",
            "Updated Lighthouse logo behavior in the navigation bar.",
            "Improved login page button styling.",
            "Improved application-wide input outline consistency.",
            "Continued validation of the updated TIMP application font across Risk Management components. These refinements improve visual consistency, map usability, and navigation behavior across the application."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Data Views, Export & Reporting",
          "items": [
            "Fixed Data Export failures when users navigate away from the current page.",
            "Fixed Data Export issues affecting some tables.",
            "Added missing export confirmation messaging.",
            "Fixed PHMSA Part Q 192.619(a)(3) Class 1 HCA total discrepancy.",
            "Fixed PHMSA operator dropdown display issues when multiple operators are selected.",
            "Fixed invalid number displays for Reassessment Interval and External Corrosion Rate on the Risk Management Data Table.",
            "Fixed Date vs DateTime and date display inconsistencies.",
            "Fixed null-value display inconsistencies in applicable Data Views and outputs."
          ]
        },
        {
          "title": "WIS & Risk Management",
          "items": [
            "Fixed error handling when users attempt to run two WIS scenarios in the same saved state.",
            "Fixed missing null options in WIS dropdowns for Reassessment Interval, External Corrosion Rate, and Internal Corrosion Rate.",
            "Fixed WIS risk layer behavior on the map.",
            "Improved WIS behavior for nullable numeric attributes.",
            "Fixed issues affecting WIS failing test cases identified during regression validation."
          ]
        },
        {
          "title": "UI, Maps & Visualization",
          "items": [
            "Fixed map legend placement so legends display within the map area.",
            "Fixed Data View legend behavior where Boolean values displayed as 0/1 instead of False/True.",
            "Fixed missing sorting functionality on the HCA/MCA page.",
            "Fixed Color By Value logic issues.",
            "Fixed excessive spacing between date attributes in the Color By Value modal.",
            "Fixed missing blue overlay behavior when Save State and Risk Unit display modals are opened.",
            "Fixed ESRI map issues identified after the ESRI upgrade.",
            "Fixed System Scope page issues identified during validation."
          ]
        },
        {
          "title": "User Access & Permissions",
          "items": [
            "Improved read-only user behavior across applicable Risk Management pages.",
            "Improved read-only access consistency for Baseline, QRA Graph, HCA/MCA, Data Table, and Export workflows.",
            "Improved consistency of permission enforcement across user-facing modules."
          ]
        },
        {
          "title": "Known Issues",
          "items": [
            "WIS and Risk Management workflows remain stable overall; however, clients with very large datasets may continue to experience occasional slowness under high processing demand. Additional performance and workflow optimizations are planned for future releases. Platform UI chart updates introduced in v26.2 represent an ongoing transition toward the Lighthouse Platform experience. Additional chart and dashboard refinements are expected in upcoming releases."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "26.1.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V26.1 1.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA is a trusted provider of integrity management software. Our solutions combine rigorous engineering with practical industry insight to help North American natural gas utilities improve visibility of their assets, strengthen decision-making, and manage risk. We are committed to maintaining high standards of quality, security, and product reliability while continuously evolving our software platform to meet the needs of a changing operational landscape."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 26.1. This version focuses on improving usability, data consistency, risk execution stability, and overall system reliability. This release includes enhancements to authentication and navigation, improvements to risk execution performance, expanded asset synchronization within Risk Assessments, Data View usability enhancements, and several important bug fixes affecting charts, filters, and reporting outputs. Overall, v26.1 strengthens analytical accuracy, improves user experience, and enhances the stability of risk runs and reporting workflows. For further information or any questions, please contact your Client Experience Manager or Account Manager."
      ],
      "groups": [
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "Login & Navigation Updates",
          "items": [
            "Updated the login experience to align with Lighthouse platform standards.",
            "Refreshed navigation layout and application styling for improved consistency and usability."
          ]
        },
        {
          "title": "Model Run (MR) & What-If Scenario (WIS) Improvements",
          "items": [
            "Increased execution timeout thresholds to reduce premature WIS failures.",
            "Improved internal processing efficiency to enhance stability for larger MR datasets."
          ]
        },
        {
          "title": "Asset Synchronization Enhancements",
          "items": [
            "Enabled synchronization of additional asset types into Risk Assessments, including Bends, Couplings, Sleeves, and Flanges. This improvement ensures more complete representation of assets within assessments, particularly in areas where multiple point assets exist at the same location."
          ]
        },
        {
          "title": "Data Views Improvements",
          "items": [
            "Added Length to Data Views to support enhanced validation and analysis.",
            "Improved column ordering and table stability in Risk Segments view.",
            "Corrected length unit display inconsistencies.",
            "Updated Risk Value layout in map legends for improved readability. These updates improve analytical clarity and reduce confusion during data review and validation."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Data Processing & Risk Execution",
          "items": [
            "Corrected PHMSA Part Q total discrepancies"
          ]
        },
        {
          "title": "UI & Visualization",
          "items": [
            "Fixed negative risk values appearing on Risk by Route graph Y-axis.",
            "Corrected Risk by Route graph displaying more than 20 routes.",
            "Resolved Date vs DateTime display inconsistencies.",
            "Fixed null value display inconsistencies in charts and tooltips.",
            "Addressed layout issues affecting charts on certain screen resolutions.",
            "Resolved filtering inconsistencies in Data Views and CBV functionality."
          ]
        },
        {
          "title": "User Access & Permissions",
          "items": [
            "Resolved read-only user behavior inconsistencies when creating or saving states.",
            "Improved consistency of permission enforcement across modules."
          ]
        },
        {
          "title": "Known Issues",
          "items": [
            "WIS runs remain stable overall; however, clients with very large datasets may continue to experience occasional slowness under high processing demand. Additional performance optimizations are planned for a future release."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "25.2.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V25.2 1 1.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA serves North American natural gas utilities by empowering them to take a more informed, optimized approach to Integrity Management based on a probabilistic understanding of risk, which PHMSA calls Best Practice. JANA has embedded its professionally engineered risk models in proprietary, multi-year, renewable software (LighthouseTM). Lighthouse helps clients make better capital allocation decisions, enabling compliance with evolving regulations and ultimately leaving the world a better place."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 25.2 . This version focuses on configurability, usability, and stability. This release introduces Configurable Risk Thresholds, enhances the What-If Scenario (WIS) confirmation flow to prevent accidental large-scale runs, adds visibility for structures on the map, and critical bug fixes to improve performance, stability, and PHMSA compliance . For further information or any questions, please contact your Client Experience Manager or Account Manager."
      ],
      "groups": [
        {
          "title": "New Features",
          "items": []
        },
        {
          "title": "Configurable Risk Thresholds",
          "items": [
            "Enabled configurable Risk Level Thresholds (up to five levels) to replace static defaults. Operations can now collaborate with clients to define thresholds that better reflect their system’s risk profile."
          ]
        },
        {
          "title": "WIS Confirmation Flow",
          "items": [
            "Added a new confirmation screen that prevents users from accidentally executing WIS runs on their entire network, ensuring stability and protecting system performance."
          ]
        },
        {
          "title": "Displaying Structures on Maps",
          "items": [
            "Implemented the ability to visualize nearby structures across Risk Management, Regulatory Tools, and Data Views modules to help Operators better understand consequence exposure."
          ]
        },
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "Application UI Enhancements",
          "items": [
            "Refined numeric formatting to include comma separators for large numbers, enforced consistent use of scientific notation for risk results, and improved data filtering, sorting, and export consistency.",
            "Improved consistency across data exports and table views.",
            "Enhanced sorting, filtering, and reset functionality on data tables.",
            "Added alphabetized ordering for Consequence results.",
            "Improved maps zoom and filtering behavior on HCA/MCA pages.",
            "Updated UI version indicators and improved error handling on profile management pages."
          ]
        },
        {
          "title": "Risk Level Filter Discrepancy",
          "items": [
            "Identified an issue where the High Risk Level Filter is not consistently applied to the Risk by Route Graph. While the Data Table correctly reflects filtered results (e.g., 2.90E+05), the Graph continues to display the unfiltered value (3.60E+05).",
            "This inconsistency affects visual alignment between the Graph and Data Table outputs during filtered WIS runs and will be corrected in a future release."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Data Processing & Execution",
          "items": [
            "These fixes ensure proper execution and data population across workflows:",
            "Fixed duplicate messageId issue causing WIS runs to stall during population.",
            "Corrected null date handling and incorrect value exports in CSV output."
          ]
        },
        {
          "title": "UI & Visualization",
          "items": [
            "These address display consistency, sorting, and map or dashboard behavior:",
            "Resolved HCA/MCA sorting and map zoom inconsistencies.",
            "Resolved Risk Dashboard graphs not loading for large segment WIS runs.",
            "Fixed filtered map inconsistencies and corrected risk value display formatting."
          ]
        },
        {
          "title": "User Access & Permissions",
          "items": [
            "These improve user experience and access controls:",
            "Addressed read-only user permissions and visibility issues across pages."
          ]
        },
        {
          "title": "Application Settings & Configuration",
          "items": [
            "These relate to profile management and validation in configuration modules:",
            "Fixed issue preventing profile deletion in System Scope.",
            "Resolved CBV Save & Apply button enabling with invalid dates."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "25.1.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V25.1.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA serves North American natural gas utilities by empowering them to take a more informed, optimized approach to Integrity Management based on a probabilistic understanding of risk, which PHMSA calls Best Practice. JANA has embedded its professionally engineered risk models in proprietary, multi-year, renewable software (LighthouseTM). Lighthouse helps clients make better capital allocation decisions, enabling compliance with evolving regulations and ultimately leaving the world a better place."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 25.1. This version delivers"
      ],
      "groups": [
        {
          "title": "(OHCA) – Phase 1. This release introduces new capabilities, enhancements, and",
          "items": [
            "critical bug fixes to improve performance, stability, and PHMSA compliance. For further information or any questions, please contact your Client Experience Manager or Account Manager."
          ]
        },
        {
          "title": "New Features",
          "items": []
        },
        {
          "title": "OHCA Data Support",
          "items": [
            "The initial rollout includes features that support the 192.710 (OHCA) compliance standard. This encompasses dedicated data views, enhanced reporting logic, and improved map visualizations."
          ]
        },
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "UI and Navigation Updates",
          "items": [
            "Standardized padding, colors, and menu behaviors for a consistent experience.",
            "Added support for AG Grid improvements and simplified configuration view layout."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Risk Management Fixes",
          "items": [
            "Fixed rounding inconsistencies in Earth Movement Susceptibility and Risk Inputs.",
            "Addressed issues with scientific notation appearing in risk charts and tables."
          ]
        },
        {
          "title": "OHCA and Data Views",
          "items": [
            "Corrected visualization and rounding errors on OHCA maps and charts.",
            "Ensured new OHCA fields display and export correctly in WIS, system, and segment views."
          ]
        },
        {
          "title": "WIS and Baseline Fixes",
          "items": [
            "AResolved baseline misselection after WIS runs.",
            "Fixed post-processing crashes and inconsistent date selections.",
            "Updated saved state modals to display scenario details correctly."
          ]
        },
        {
          "title": "UI Fixes",
          "items": [
            "Improved tooltip display and chart legends across the application.",
            "Standardized profile dropdown and resolved navigation inconsistencies.",
            "Addressed AG Grid rendering issues with NULL and empty values."
          ]
        },
        {
          "title": "Export & Table Accuracy",
          "items": [
            "Fixed export issues related to document ranges and ordering of fields.",
            "Ensured NULL values are clearly labeled and handled properly in data exports."
          ]
        },
        {
          "title": "Security & Performance",
          "items": [
            "Resolved high-risk vulnerabilities and security bypass conditions.",
            "Improved container-level health reporting and removed unused containers."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "24.3.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA Release Notes - Lighthouse TIMP v24.3.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA serves North American natural gas utilities by empowering them to take a more informed, optimized approach to Integrity Management based on a probabilistic understanding of risk, which PHMSA calls Best Practice. JANA has embedded its professionally engineered risk models in proprietary, multi-year, renewable software (LighthouseTM). Lighthouse helps clients make better capital allocation decisions, enabling compliance with evolving regulations and ultimately leaving the world a better place."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse leverages JANA’s expertise in Integrity Management-related data, quantitative risk modeling, and software to help answer the question every LDC has: “where do I spend the next dollar to reduce the most risk?”. It’s a single, flexible, accessible, and intuitive software platform that serves as a guiding light to help LDCs navigate pipeline integrity, ensuring and demonstrating compliance with regulatory requirements. Lighthouse® (TIMP) was developed to support LDCs in the development and prioritization of their Transmission Integrity Management Programs and compliance with the Pipeline Hazardous Materials Safety Administration (PHMSA) Mega Rule, Lighthouse TIMP addresses the larger diameter, much higher-pressure pipelines that move large volumes of gas around client networks and feed distribution pipelines. Lighthouse TIMP addresses all standard integrity threats to fulfill the requirements of ASME B31.8S for body of pipe and main-line valves via JANA’s J-TIMP™ models. With results displayed in charts, tables, and maps, Lighthouse TIMP provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, allowing LDCs to measure risk reductions year over year, optimize operations and maintenance planning, and easily defend risk models, mitigation decisions, and rate cases to regulators."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "JANA is pleased to announce the release of Lighthouse TIMP 24.3. This release is an extension of our ongoing compliance with the Mega Rule Extension Part 1, ensuring that previous functionality works as intended while introducing several enhancements and bug fixes to improve the overall user experience of the application. For further information or any questions, please contact your Client Experience Manager or Account Manager."
      ],
      "groups": [
        {
          "title": "New Features",
          "items": [
            "There are no new features introduced in this release. The focus of this update was to refine existing functionality, improve data precision, and address key improvements based on user feedback and ongoing Mega Rule compliance efforts."
          ]
        },
        {
          "title": "Enhancements",
          "items": []
        },
        {
          "title": "Scientific Notation & Data Precision",
          "items": [
            "Data tables under Risk Management were updated to display values in scientific notation with two significant digits, ensuring clearer and more consistent presentation of risk results for easier comparison and interpretation.",
            "Wall Thickness values are now displayed with three decimal places in relevant data tables, maps, and chart axes for greater accuracy."
          ]
        },
        {
          "title": "Distance Measures Update",
          "items": [
            "Enhanced distance measurements in Risk Management and Data Management views by displaying values in feet with three decimal places, ensuring greater accuracy and alignment between the front-end and back-end data representations."
          ]
        },
        {
          "title": "Consistent Date Management",
          "items": [
            "Standardized date formats to ISO 8601 across all views to follow the YYYY-MM-DD format, ensuring clarity and consistency in date representation.",
            "Updated all date-type columns to round differences to two decimal places, providing improved readability in reports and exports."
          ]
        },
        {
          "title": "Data Export Enhancements",
          "items": [
            "Improved data export for Risk Input and Output, ensuring no unintended rounding for exported data."
          ]
        },
        {
          "title": "Application Interface Improvements",
          "items": [
            "Removed the non-functional “Compare States” button to simplify the UI.",
            "Improved the WIS scenario creation dropdown by enabling search functionality, allowing users to quickly locate specific scenarios.",
            "Ensured Y-axis labels on LR charts under Risk Management are displayed clearly, truncating only when necessary."
          ]
        },
        {
          "title": "Data Model Improvements",
          "items": [
            "Risk Modeling Additions",
            "Addressed Earth Movement Susceptibility rounding issues to ensure correct calculations in risk assessments.",
            "Added missing Determination Method Domain 192.619(a)(3) to support accurate PHMSA reporting. Soil Type Expansion",
            "Integrated new soil types from SSURGO to enhance risk modeling for different environmental conditions. Corrosion Rate Updates",
            "Updated InternalCorrosionRate to be nullable, simplifying ETL processes while ensuring data integrity during risk evaluations."
          ]
        },
        {
          "title": "Bug Fixes",
          "items": []
        },
        {
          "title": "Risk Management Fixes",
          "items": [
            "Corrected an issue causing delays when loading POF Segments, COF Segments, and Risk Segment tables.",
            "Fixed a bug causing incorrect wall thickness values on charts and maps."
          ]
        },
        {
          "title": "Data Management Fixes",
          "items": [
            "Resolved a bug where date attributes in data views were incorrectly showing time information."
          ]
        },
        {
          "title": "Regulatory Tools Fixes",
          "items": [
            "Addressed crashes when entering dates manually on the HCA/MCA page."
          ]
        },
        {
          "title": "PHMSA Reporting Fixes",
          "items": [
            "Resolved missing determination methods in PHMSA Part Q reports."
          ]
        },
        {
          "title": "General UI Fixes",
          "items": [
            "Fixed inconsistencies with the Boolean attribute info section, removing duplicate words.",
            "Addressed outdated AG Grid license messages on key pages.",
            "Ensured accurate tooltip values on LR Charts and Data Tables."
          ]
        },
        {
          "title": "Back-End Fixes",
          "items": [
            "Corrected Earth Movement Susceptibility datatype and probability value settings for better scenario accuracy."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "24.2.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA Release Notes - Lighthouse TIMP V24.2.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA® is dedicated to helping clients drive compliance and safety in their pipeline systems. JANA applies what PHMSA (Pipeline and Hazardous Materials Safety Administration) calls Best Practice—probabilistic risk modeling—to proactively manage leak management and corrosion issues on gas pipelines. Built on 15 years of proprietary data and analysis from JANA’s pipeline laboratory, including more than 325 million hours of pipe and component test data, our models and software are defensible and highly predictive. Our Integrity Data suite also enables pipeline operators to capture and analyze their pipeline asset data."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse® Transmission Integrity Management Program (TIMP) provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, with results displayed in charts, tables, and maps. These reports, along with Lighthouse’s mitigation tools, help to drive better integrity management decisions and risk reduction throughout the transmission system."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "We are pleased to announce the release of Lighthouse TIMP 24.2. This release is an extension of our ongoing compliance with the Mega Rule, ensuring that previous functionality works as intended while introducing several enhancements and bug fixes to improve the overall user experience of the application. Below are the details of the new features, enhancements, and bug fixes included in this release."
      ]
    },
    {
      "id": "new-features",
      "title": "NEW FEATURES",
      "paragraphs": [
        "There are no new features introduced in this release. The focus of this update was to refine existing functionality and address key improvements based on user feedback and ongoing Mega Rule compliance efforts."
      ]
    },
    {
      "id": "enhancements",
      "title": "ENHANCEMENTS",
      "paragraphs": [
        "PHMSA Report : The PHMSA report template has been updated to align with the latest regulatory requirements (7100.2-1), including updates to Part J.",
        "What-If-Scenario (WIS): Introduced new functionalities for handling date-type attributes in WIS, enabling better data analysis.",
        "Data Export: The export dropdown and data table accuracy have been improved to provide a more reliable and efficient data export experience.",
        "What-If Scenarios (WIS): Users now get notified if the WIS scope they open does not match the current scope, ensuring users are using the application without user errors.",
        "Data Views - Updated all data views tabular functionality to accommodate new attributes, allowing for better visualization of the ILI range data and easier data manipulation.",
        "Color By Value (CBV): The CBV range filter tool can now support dates, allowing users to color-code data for better visualization and more efficient analysis.",
        "LR Chart: LR charts tooltip improved to handle historic and current data, ensuring clear and accurate data visualization.",
        "LR Charts: Improved the display of date-type LR charts for both Date Management & Risk Management by showing only the year on the Y-axis and tooltips, enhancing readability and trend visualization."
      ]
    },
    {
      "id": "bug-fixes",
      "title": "BUG FIXES",
      "paragraphs": [
        "UI Consistency and Styling:",
        "Fixed various styling inconsistencies in the application, such as standardizing input outlines and correcting spacing on the WIS creation page.",
        "Resolved an issue where unsuccessful data export popups displayed as green instead of red.",
        "PHMSA Reporting Fixes:",
        "Fixed issues where total miles in PHMSA Parts D and Q were not getting updated correctly.",
        "Addressed inconsistencies in PHMSA Part I offshore data output, ensuring it matches the expected query.",
        "Resolved missing error messages on failed PHMSA report downloads.",
        "LR Chart Fixes:",
        "Addressed issues with tooltips on LR charts displaying the same value for historic and current data points.",
        "Fixed a bug where the first rule for an attribute was changing according to the second one.",
        "Fixed Saved States feature that allows users to create and view unpublished WIS. These cards display important details such as WIS name, date, and status. Users can now view the scope of the WIS from the Saved States card without having to open the WIS."
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440 For further information or any questions, please contact the client experience team. Thank you for your continued support as we enhance the application."
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "24.1.0",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA Release Notes - Lighthouse TIMP v24.1.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA® is dedicated to helping clients drive compliance and safety in their pipeline systems. JANA applies what PHMSA (Pipeline and Hazardous Materials Safety Administration) calls Best Practice—probabilistic risk modeling—to proactively manage leak management and corrosion issues on gas pipelines. Built on 15 years of proprietary data and analysis from JANA’s pipeline laboratory, including more than 325 million hours of pipe and component test data, our models and software are defensible and highly predictive. Our Integrity Data suite also enables pipeline operators to capture and analyze their pipeline asset data."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse® Transmission Integrity Management Program (TIMP) provides a reliable and comprehensive approach to manage the risk and integrity of transportation assets, with results displayed in charts, tables, and maps. These reports, along with Lighthouse’s mitigation and project planning tools, help to drive better integrity management decisions and risk reduction throughout the transportation system."
      ]
    },
    {
      "id": "release-overview",
      "title": "RELEASE OVERVIEW",
      "paragraphs": [
        "We are pleased to announce the release of Lighthouse TIMP 24.1. This update primarily focuses on ensuring compliance with the latest Mega Rule standards. These changes are designed to ensure that our software remains compliant with the latest federal regulations while continuing to provide reliable and accurate risk assessments. In addition to these critical compliance updates, we have also included various enhancements and bug fixes to improve the overall performance and user experience of the application. Below are the details of the changes and the rationale behind this release."
      ]
    },
    {
      "id": "new-features",
      "title": "NEW FEATURES",
      "groups": [
        {
          "title": "PHMSA Mega Rule Compliance",
          "items": [
            "Implemented new models to better differentiate the various Weather-related and Outside force models specified with the MEGA Rule. The new added models are:",
            "Seismic Activity",
            "Landslide",
            "Subsidence",
            "Frost Heave",
            "Blasting",
            "Other Load Revised numerous factors across several failure modes to account for mitigative effects of pressure tests and other safety measures. These models are:",
            "Internal Corrosion",
            "External Corrosion",
            "Stress Corrosion Cracking",
            "Girth Welds",
            "Seam Welds",
            "Construction defects",
            "Manufacturing defects The Earth Movement category has been refined and is now represented by three distinct models: Seismic Activity, Landslide, and Subsidence. This enhancement improves our ability to assess risks related to Weather and Outside Forces, providing a more granular and accurate risk evaluation."
          ]
        }
      ]
    },
    {
      "id": "enhancements",
      "title": "ENHANCEMENTS",
      "paragraphs": [
        "Various Event Tables have been updated to improve accuracy and consistency. The updated tables are:",
        "Bend",
        "Commodity Range",
        "Coupling",
        "DOC Range",
        "ECDA",
        "Electrical Interference",
        "Flange",
        "ICDA",
        "Isolation Section Range",
        "MAOP Range",
        "One Call",
        "Operating Pressure Range",
        "Operating Stress Range",
        "Operating Temperature",
        "Patrol",
        "Piggable Range",
        "Pipe Inspection Finding",
        "Pipe Segment",
        "Pressure Test",
        "Repair Range",
        "Sleeve",
        "Valve The baseline failure frequencies for the following models have been updated to reflect the latest industry data, ensuring more accurate risk assessments:",
        "Bend",
        "Construction Defect",
        "Coupling",
        "Earth Movement",
        "External Corrosion",
        "Flange",
        "Flood",
        "Girth Weld",
        "Incorrect Operation",
        "Internal Corrosion",
        "Land Vehicle",
        "Landslide",
        "Lightning",
        "Manufacturing Defect",
        "Other Load",
        "Seam Weld",
        "Sleeve",
        "Stress Corrosion Cracking",
        "Valve",
        "Vandalism",
        "Watercraft Added new susceptibility factors for the following models; Flood, Vandalism, Blasting, Subsidence, Frost Heave, Landslide, Seismic Activity and Other Load to enhance risk assessment precision. Updated geohazard factors to ensure consistency as a part of the Mega Rule compliance efforts. Addressed issues with flood susceptibility inputs to prevent negative failure frequencies, ensuring logical and reliable risk estimations."
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440 For further information or any questions, please contact the client experience team. Thank you for your continued support as we enhance the application."
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "23.1.5",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Release-Notes_TIMP_V23.1.5.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "about-jana",
      "title": "ABOUT JANA",
      "paragraphs": [
        "JANA® is dedicated to helping clients drive compliance and safety in their pipeline systems. JANA applies what PHMSA (Pipeline and Hazardous Materials Safety Administration) calls Best Practice—probabilistic risk modeling—to proactively manage leak management and corrosion issues on gas pipelines. Built on 15 years of proprietary data and analysis from JANA’s pipeline laboratory, including more than 325 million hours of pipe and component test data, our models and software are defensible and highly predictive. Our Integrity Data suite also enables pipeline operators to capture and analyze their pipeline asset data."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse® Transmission Integrity Management Program (TIMP) provides a reliable and comprehensive approach to manage the risk and integrity of transportation assets, with results displayed in charts, tables, and maps. These reports, along with Lighthouse’s mitigation and project planning tools, help to drive better integrity management decisions and risk reduction throughout the transportation system."
      ]
    },
    {
      "id": "patch-release-overview",
      "title": "PATCH RELEASE OVERVIEW",
      "paragraphs": [
        "A patch release for version 23.1.5 has been successfully implemented to address issues identified in the Quantitative Risk Assessment and Risk Model integration Wrapper in the Lighthouse TIMP application. These updates enhance the accuracy and reliability of the data without altering the overall data structure. These updates are aimed at improving the reliability, accuracy, and maintainability of your risk assessment software. They ensure that the calculations are more realistic, consistent, and tailored to real-world scenarios, while also making the software more robust and future-proof by leveraging the latest Python features. Below are the details of the changes and the rationale behind this patch."
      ]
    },
    {
      "id": "new-features",
      "title": "NEW FEATURES",
      "groups": [
        {
          "title": "Quantitative Risk Assessment (QRA) Changes",
          "items": []
        },
        {
          "title": "Cap Fatalities/Injuries in Health & Safety:",
          "items": [
            "In real-world scenarios, it’s unrealistic to have excessively high numbers of fatalities or injuries. This feature ensures that the consequence calculations remain within a reasonable and configurable range, improving the accuracy and realism of risk assessments."
          ]
        },
        {
          "title": "Risk Model Integration Wrapper (RMIW) Changes",
          "items": []
        },
        {
          "title": "Detect Errors Earlier With Pattern Matching (RMIW):",
          "items": [
            "Structural pattern matching allows the software to identify and handle malformed JSON payloads more effectively, reducing the likelihood of errors and improving the overall stability of the application."
          ]
        }
      ]
    },
    {
      "id": "enhancements",
      "title": "ENHANCEMENTS",
      "groups": [
        {
          "title": "Quantitative Risk Assessment (QRA) Changes",
          "items": []
        },
        {
          "title": "Support Fully Deterministic Risk Results:",
          "items": [
            "Deterministic results are critical for certain use cases where reproducibility is essential. By allowing deterministic excavation estimates, users can achieve consistent results across multiple runs, which is important for regulatory compliance and reliable decision-making."
          ]
        },
        {
          "title": "Upgrade to Python 3.11:",
          "items": [
            "Python 3.11 is more secure, faster, and better supported than previous versions. Upgrading ensures that your software remains compatible with current libraries and avoids potential issues caused by deprecated features in older Python versions."
          ]
        },
        {
          "title": "Constrain Property Damage Cost Estimates:",
          "items": [
            "This change ensures that property damage estimates are more realistic by constraining them within reasonable limits. It prevents extreme estimates that could skew risk assessments and provides a more accurate reflection of actual costs."
          ]
        },
        {
          "title": "Define an Interval Lookup Table Class:",
          "items": [
            "By defining a specialized class for interval lookups, the software can more efficiently and accurately handle data that falls within specific ranges. This change simplifies the codebase and improves the performance and reliability of related calculations."
          ]
        },
        {
          "title": "Enhance Cost Estimate Overrides:",
          "items": [
            "This tweak prevents the system from producing unreasonable cost estimates for small- diameter pipes, ensuring that the overrides yield more accurate and realistic results in all scenarios."
          ]
        },
        {
          "title": "Risk Model Integration Wrapper (RMIW) Changes",
          "items": []
        },
        {
          "title": "Accommodate Interval Tables (RMIW):",
          "items": [
            "This change ensures that the new interval lookup tables are fully integrated into the system, allowing for more precise and configurable risk assessments. It enhances the flexibility of the repair estimator’s configuration."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Firefox",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440 For further information or any questions, please contact the client experience team. Thank you for your continued support as we enhance the application."
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
},
{
  "version": "23.1.4",
  "audience": "Client release notes",
  "date": "Supplied client release document",
  "source": "JANA-Product_LighthouseTIMP_Release-Notes_v23.1.4.pdf",
  "transcribed": true,
  "sections": [
    {
      "id": "company-overview",
      "title": "COMPANY OVERVIEW",
      "paragraphs": [
        "JANA® is dedicated to helping clients drive compliance and safety in their pipeline systems. JANA applies what PHMSA (Pipeline and Hazardous Materials Safety Administration) calls Best Practice—probabilistic risk modeling—to proactively manage leak management and corrosion issues on gas pipelines. Built on 15 years of proprietary data and analysis from JANA’s pipeline laboratory, including more than 325 million hours of pipe and component test data, our models and software are defensible and highly predictive. Our Integrity Data suite also enables pipeline operators to capture and analyze their pipeline asset data."
      ]
    },
    {
      "id": "product-overview",
      "title": "PRODUCT OVERVIEW",
      "paragraphs": [
        "Lighthouse® Transmission Integrity Management Program (TIMP) provides a reliable and comprehensive approach to manage the risk and integrity of transmission assets, with results displayed in charts, tables, and maps. These reports, along with Lighthouse’s mitigation and project planning tools, help to drive better integrity management decisions and risk reduction throughout the transmission system."
      ]
    },
    {
      "id": "patch-release-overview",
      "title": "PATCH RELEASE OVERVIEW",
      "paragraphs": [
        "Announcing a patch release for Lighthouse TIMP version 23.1.4, addressing several critical issues and implementing important development changes to improve the performance and reliability of the application. Below is a detailed description of the issues addressed, the development changes made, the approach taken for this hotfix, and the verification process."
      ]
    },
    {
      "id": "recent-update",
      "title": "RECENT UPDATE",
      "groups": [
        {
          "title": "PHMSA Report Part B1, K, T",
          "items": [
            "The following changes that have been made are related to the PHMSA report. Part B1 – Updated the Mileage of HCA Method 2: The mileage calculation for the HCA (High Consequence Area) method 2 has been updated to ensure that the mileage data is accurate and reflects the latest standards and requirements. Part K – Repaired Bug in Mileage for Unknown SMYS: An issue where the mileage for pipelines with unknown SMYS (Specified Minimum Yield Strength) was not being calculated correctly has been resolved. This fix ensures that all mileage data, even for pipelines with unknown SMYS, is now accurate and reliable. PHMSA Report Part T – Updated the Mileage of HCA Method 2: In line with Part B1, additional updates have been made to the mileage calculation for the HCA method 2 to further refine and improve the accuracy of this data."
          ]
        }
      ]
    },
    {
      "id": "enhancements",
      "title": "ENHANCEMENTS",
      "groups": [
        {
          "title": "PHMSA Report Enhancements",
          "items": [
            "To enhance the functionality and performance of our application, the following development changes have been implemented related to the PHMSA Report: Pipeline Segment Table Update: The reference to the pipeline.Segment table in the code has been replaced with the pipeline.PhmsaSegment table. This change streamlines the data structure and improves the efficiency of the application. OperatingStressPctSmysDq Data Source Update: The data for OperatingStressPctSmysDq will now be sourced from the [event].[OperatingStressRange] table. This update ensures that we are using the most accurate and up-to-date data for operating stress calculations. PHMSA DS Process Update: The OperatingStressPctSmysDq column will now be considered in the PHMSA DS (Pipeline and Hazardous Materials Safety Administration Data System) process. This inclusion enhances the robustness of our data processing and reporting capabilities. New Column Creation: A new column has been created in the PhmsaSegmentAttribute table to populate the OperatingStressPctSmysDq data from the PHMSA DS output table. This addition helps maintain a comprehensive and detailed dataset. Report Dependency Removal: The dependency on the EventTableDataQuality table in our PHMSA code has been removed. This change reduces complexity and potential points of failure in our codebase."
          ]
        }
      ]
    },
    {
      "id": "system-requirements",
      "title": "SYSTEM REQUIREMENTS",
      "paragraphs": [
        "All Lighthouse TIMP components are hosted on Microsoft Azure. The following are the recommended systems and settings for end user devices."
      ],
      "groups": [
        {
          "title": "Workstation Requirements",
          "items": [
            "RAM—Minimum 2 GB; recommended 4 GB",
            "CPU—Minimum dual core; recommended 4-core"
          ]
        },
        {
          "title": "Recommended Browsers",
          "items": [
            "Latest stable version:",
            "Chrome",
            "Firefox",
            "Edge"
          ]
        },
        {
          "title": "Display Resolutions",
          "items": [
            "At 100% scale:",
            "1920 x 1080 (recommended)",
            "2560 x 1440"
          ]
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contact",
      "paragraphs": [
        "Website JANAcorporation.com Email support@JANAcorporation.com Phone (905) 726-8550 Corporate Head Office 1-305 Industrial Parkway South Aurora, ON L4G 6X7"
      ]
    }
  ]
}
];
