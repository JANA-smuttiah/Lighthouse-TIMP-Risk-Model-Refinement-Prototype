// Selected source cells from the MR2 V2 CoF workbook. Each row ends with its worksheet row number.
// Illustrative complete segments for the New Dashboard only; not workbook results.
// Totals follow the workbook's consequence order, in thousands of RU.
window.lhCofRankingDemo = [
  ['DEMO-101',0,240,[80,45,120,2400,600,300,120,250,100,45]],
  ['DEMO-102',240,480,[160,90,80,400,2100,450,100,600,280,60]],
  ['DEMO-103',0,180,[250,35,250,300,200,2300,160,400,180,90]],
  ['DEMO-104',600,850,[300,80,200,650,400,500,130,1400,600,100]],
  ['DEMO-105',100,390,[1100,100,170,700,400,300,250,350,120,140]],
  ['DEMO-106',0,300,[200,600,900,450,300,300,350,350,200,150]],
  ['DEMO-107',900,1200,[100,50,100,2000,250,200,150,300,180,90]],
  ['DEMO-108',0,150,[180,60,130,100,1900,300,130,260,150,80]],
  ['DEMO-109',150,340,[180,70,200,120,200,1800,120,270,120,110]],
  ['DEMO-110',1400,1700,[130,70,250,180,240,400,300,850,500,140]],
  ['DEMO-111',0,220,[200,800,400,100,200,250,300,200,160,250]],
  ['DEMO-112',400,610,[400,100,100,150,100,200,100,250,1100,200]],
  ['DEMO-113',800,1020,[100,60,250,150,120,250,950,300,180,140]],
  ['DEMO-114',0,190,[150,350,400,150,200,300,200,250,160,350]]
].map(([route,from,to,totals],index) => ({
  route,from,to,totals:totals.map(value => value*1000),
  structures:Array.from({length:18+index*3},(_,i) => `DEMO-${index+1}-${i+1}`),
  scenarioShares:[.03,.02,.08,.04,.16,.07,.5,.1]
}));
window.lhCofWorksheetTables = {
  "structure-data": {sheet:"Structure Data",
    // The range card uses the user-supplied Structure Data table, not the MR2 V2 extract.
    inputBounds:[
      ["Indoor occupants",0,27.840],
      ["Outdoor occupants",0,7.812],
      ["Valuation",0,1199688988.10],
      ["Geometry SRID",3424,3424],
      ["Geometry area",102.109,3751867.073]
    ],
    tables:[
    {"title":"Valuation examples","headers":["Workbook selection","Structure type","Area (sq ft)","Indoor occupants","Outdoor occupants","Valuation (USD)"],"note":"Rows 25-26 are MR1 comparison examples; these four rows are not a full distribution.","rows":[
      ["Max Valuation Usd","Commercial","2306058.30078125","3.7631999999999999","5.0316000000000001","730249038.53807998",21],
      ["Min Valuation Usd","Park","0","0","0","0",22],
      ["Max Valuation Usd","Commercial","2306057.37109375","3.7629999999999999","5.032","708979649.06609797",25],
      ["Min Valuation Usd","Playground","4298.39453125","0","0.23899999999999999","0",26]
    ]}
  ]},
  "fatalities": {sheet:"Fatalities",
    // Bounds and rankings from the user-supplied Fatalities tables.
    inputBounds:[
      ["Pinhole leak with ignition",0,0],
      ["Pinhole leak without ignition",0,0],
      ["Medium leak with ignition",0,2.63e-6],
      ["Medium leak without ignition",0,0],
      ["Large leak with ignition",0,1],
      ["Large leak without ignition",0,0],
      ["Rupture with ignition",0,10.644],
      ["Rupture without ignition",8.33e-3,8.33e-3]
    ],
    rankingScenarios:['PLI','PLNI','MLI','MLNI','LLI','LLNI','RI','RNI'],
    // Rows: route, from, to, structure count, fatalities in scenario order, then LLI and RI costs in USD.
    rankings:[
      {scenario:'RI',title:'Rupture with ignition',rows:[
        ['58',190.262,210.263,70,[0,0,0,0,0,0,10.64,8.33e-3],0,127730881.41],
        ['58',173.044,190.262,70,[0,0,0,0,0,0,10.64,8.33e-3],0,127694682.50],
        ['58',170.262,173.044,70,[0,0,0,0,0,0,10.56,8.33e-3],0,126679417.34]
      ]},
      {scenario:'LLI',title:'Large leak with ignition',rows:[
        ['31',9538,9556.059,41,[0,0,8.21e-8,0,1,0,7.81,8.33e-3],12000000,93744000],
        ['31',9337,9354.536,38,[0,0,6.37e-24,0,1,0,7.81,8.33e-3],12000000,93744000],
        ['31',19756,19775.713,113,[0,0,0,0,1,0,2.32,8.33e-3],12000000,27840000]
      ]},
      {scenario:'MLI',title:'Medium leak with ignition',rows:[
        ['31',9478,9484.331,38,[0,0,0,0,1,0,7.81,8.33e-3],12000000,93744000],
        ['31',9475,9478.185,38,[0,0,0,0,1,0,7.81,8.33e-3],12000000,93744000],
        ['31',9484,9499.365,39,[0,0,0,0,1,0,7.81,8.33e-3],12000000,93744000]
      ]},
      {scenario:'PLI',title:'Pinhole leak with ignition',rows:[
        ['1',37,39.05,13,[0,0,0,0,0,0,0,8.33e-3],0,0],
        ['108',10198,10199.619,43,[0,0,0,0,0,0,0.91,8.33e-3],0,10956619.68],
        ['94',18169,18174.032,33,[0,0,0,0,0,0,0,8.33e-3],0,0]
      ]}
    ],
    tables:[
    {"title":"PHMSA comparison by release size","headers":["Release size","Ignition","Minimum (people)","Maximum (people)"],"note":"Grouped PHMSA benchmark bounds from the workbook, not a histogram.","rows":[
      ["large_leak","NO","0","1",56],
      ["medium_leak","NO","0","0",57],
      ["pinhole_leak","NO","0","0",58],
      ["rupture","NO","0","1",59],
      ["large_leak","YES","0","1",60],
      ["pinhole_leak","YES","0","0",61],
      ["rupture","YES","0","8",62]
    ]}
  ]},
  "injuries": {sheet:"Injuries",tables:[
    {"title":"Top 3 by rupture with ignition","headers":["Route ID","From measure","To measure","Structures","PLI","PLNI","MLI","MLNI","LLI","LLNI","RI","RNI"],"note":"Scenario columns are modeled injuries (people), not monetary amounts.","rows":[
      ["2519","2100","2126.9639999999999","135","4.61133489920275E-2","0","1.6334341551366999E-5","0","0.48764020214731701","0","239.33575253743001","2.6474637297469E-2",17],
      ["2519","2126.9639999999999","2169.2579999999998","144","7.4716805024582501E-54","0","2.6991159151629399E-5","0","0.146609277687197","0","238.269115754594","2.6474637297469E-2",18],
      ["2519","2000","2100","141","1.7200065026862199E-48","0","3.6794235367581301E-5","0","2","0","234.81712025241501","2.6474637297469E-2",19]
    ]},
    {"title":"Top 3 by large leak with ignition","headers":["Route ID","From measure","To measure","Structures","PLI","PLNI","MLI","MLNI","LLI","LLNI","RI","RNI"],"note":"Scenario columns are modeled injuries (people), not monetary amounts.","rows":[
      ["1757","10200","10237.445","83","1.1744252165218599E-105","0","2.2669908807815401E-26","0","2","0","3.4873426993110801","2.6474637297469E-2",21],
      ["2574","41034.186000000002","41100","586","1.7855021155883501E-63","0","7.9058586617832195E-9","0","2","0","47.124779682692797","2.6474637297469E-2",22],
      ["1740","69700","69800","726","6.4732033741907202E-83","0","6.8311150562770401E-16","0","2","0","10.1829972522226","2.6474637297469E-2",23]
    ]},
    {"title":"Top 3 by medium leak with ignition","headers":["Route ID","From measure","To measure","Structures","PLI","PLNI","MLI","MLNI","LLI","LLNI","RI","RNI"],"note":"Scenario columns are modeled injuries (people), not monetary amounts.","rows":[
      ["1797","225.983","235.595","209","1.04577119666591E-23","0","2","0","2.97749030042187E-12","0","13.8668480623409","2.6474637297469E-2",25],
      ["1740","69800","69900","734","7.7955572100026003E-25","0","2","0","2","0","11.1986270820718","2.6474637297469E-2",26],
      ["2788","32300","32300.645","29","3.2615626196704601E-16","0","2","0","0.14001397753212499","0","3.48592196651901","2.6474637297469E-2",27]
    ]},
    {"title":"Top 3 by pinhole leak with ignition","headers":["Route ID","From measure","To measure","Structures","PLI","PLNI","MLI","MLNI","LLI","LLNI","RI","RNI"],"note":"Scenario columns are modeled injuries (people), not monetary amounts.","rows":[
      ["2315","600","604.50800000000004","5","1","0","1.58633057036894E-9","0","1.22447557928407E-62","0","2.6474637297469E-2","2.6474637297469E-2",29],
      ["2315","604.50800000000004","624.68399999999997","5","1","0","1.1172396341407801E-15","0","5.2721879714323999E-63","0","2.6474637297469E-2","2.6474637297469E-2",30],
      ["2315","624.68399999999997","624.70000000000005","5","1","0","4.52159481341775E-172","0","1.63482622167573E-63","0","2.6474637297469E-2","2.6474637297469E-2",31]
    ]},
    {"title":"PHMSA comparison by release size","headers":["Release size","Ignition","Minimum (people)","Maximum (people)"],"note":"Grouped PHMSA benchmark bounds from the workbook, not a histogram.","rows":[
      ["large_leak","NO","0","4",57],
      ["medium_leak","NO","0","0",58],
      ["pinhole_leak","NO","0","0",59],
      ["rupture","NO","0","1",60],
      ["large_leak","YES","0","2",61],
      ["pinhole_leak","YES","0","1",62],
      ["rupture","YES","0","51",63]
    ]}
  ]},
  "property-types": {sheet:"Property Types",tables:[
    {"title":"Building counts and bounds by structure type","headers":["Structure type","Building count","Min valuation (USD)","Max valuation (USD)","Min indoor occupants","Max indoor occupants","Min outdoor occupants","Max outdoor occupants"],"rows":[
      ["Commercial","2258","37746.951708472203","730249038.53807998","0","51.072000000000003","0","68.286000000000001",35],
      ["Hospital","7","1036848.0715371399","420805927.44095099","2.4269999999999898","141.73679999999999","0.38400000000000001","22.425599999999999",36],
      ["Industrial","144","66599.104063333405","172107941.82919201","0","81.411199999999994","0","31.283199999999901",37],
      ["Institutional","133","497803.12823999999","45647724.044519998","0.1792","5.5552000000000001","0.23960000000000001","7.4276",38],
      ["MultistoryResidential","1228","93930.188053333404","119674621.485626","1.2771999999999999","109.839199999999","0.4708","40.488799999999998",39],
      ["NursingHome","33","1767199.2594846401","60632255.828997098","0.485399999999999","113.098199999999","7.6799999999999993E-2","17.894400000000001",40],
      ["Park","3594","0","0","0","0","0","1.0899740348981399",41],
      ["Playground","16936","0","0","0","0","0","18.840399999999999",42],
      ["Prison","22","124281.453879583","34756999.869381897","0","182.02499999999901","0","28.8",43],
      ["Residential","22956","66559.642359999998","8257066.2211525002","0.63859999999999995","3.1929999999999898","0.2354","1.177",44],
      ["School","115","288872.7597","104086816.18638","0","164.32640000000001","0","219.7132",45],
      ["Shed","23992","2185.7863466666699","8983927.0089600198","0","0","0","0",46],
      ["Unoccupied","3116","0","0","0","0","0","0",47]
    ]},
    {"title":"Maximum property damage by scenario","headers":["PLI (RU)","PLNI (RU)","MLI (RU)","MLNI (RU)","LLI (RU)","LLNI (RU)","RI (RU)","RNI (RU)"],"note":"RU displays the source monetary amounts without conversion.","rows":[
      ["100000","1000","500000","2200","1000000","2200","50443763.753737502","13300",12]
    ]}
  ]},
  "scenario-summary": {sheet:"SA Summary",tables:[

  ]},
  "scenario-fatality": {sheet:"SA - Fatality",tables:[
    {"title":"Maximum consequence by scenario","headers":["PLI (RU)","PLNI (RU)","MLI (RU)","MLNI (RU)","LLI (RU)","LLNI (RU)","RI (RU)","RNI (RU)"],"note":"Raw workbook maxima. RU displays the source monetary amounts without conversion.","rows":[
      ["0","0","14200000","0","14200000","0","3260821701.0566101","100000",12]
    ]},
    {"title":"Top 10 segments: rupture with ignition","headers":["Route ID","From measure","To measure","Structures","Consequence (RU)","Fatalities (people)"],"rows":[
      ["1710","10000.6","10356.868","778","3260821701.0566101","229.635331060325",31],
      ["1710","9857.8850000000002","9987.9169999999995","803","3244798359.8137598","228.50692674744801",32],
      ["1710","9987.9169999999995","10000.6","777","3239581643.5676699","228.13955236391999",33],
      ["1710","9788.777","9857.8850000000002","803","3203891955.5135698","225.626194050251",34],
      ["1710","9731.973","9788.777","806","2604838821.6580501","183.43935363789001",35],
      ["2721","0","4.88","517","2520458758.9445801","177.49709570032201",36],
      ["2722","0","2.67","516","2511834338.3014698","176.889742133906",37],
      ["2728","0","6","516","2510790011.5988798","176.816197999921",38],
      ["2722","2.67","6","516","2509086694.3966999","176.69624608427401",39],
      ["2723","0","4","516","2505379712.4129701","176.435191014997",40]
    ]},
    {"title":"Workbook buffer examples","headers":["Route ID","From measure","To measure","Structure type","Buffer size (ft)","Distance from asset (ft)"],"rows":[
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","90.272208099300897",45],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","91.785988585923604",46],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","93.604176231071193",47],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","97.733336951933893",48],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","98.338906105099099",49],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","105.15782506414",50],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","108.961038666192",51],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","109.241855016912",52],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","135.27509193588901",53],
      ["1710","10000.6","10356.868","Playground","1640.4199470000001","136.59246744260301",54]
    ]}
  ]},
  "scenario-injury": {sheet:"SA - Injury",tables:[
    {"title":"Maximum consequence by scenario","headers":["PLI (RU)","PLNI (RU)","MLI (RU)","MLNI (RU)","LLI (RU)","LLNI (RU)","RI (RU)","RNI (RU)"],"note":"Raw workbook maxima. RU displays the source monetary amounts without conversion.","rows":[
      ["3777200","0","7554400","0","7554400","0","904019004.48438299","100000",12]
    ]},
    {"title":"Top 10 segments: rupture with ignition","headers":["Route ID","From measure","To measure","Structures","Consequence (RU)"],"note":"The worksheet repeats a fatality-specific heading for its extra metric. That column is omitted here because its meaning is ambiguous.","rows":[
      ["2519","2100","2126.9639999999999","135","904019004.48438299",31],
      ["2519","2126.9639999999999","2169.2579999999998","144","899990104.02825296",32],
      ["2519","2000","2100","141","886951226.61742198",33],
      ["2519","2169.2579999999998","2200","145","882577513.70159996",34],
      ["2519","2200","2226.4630000000002","142","860497412.78675401",35],
      ["2519","1928.14","2000","137","853617297.57355905",36],
      ["2519","1900","1928.14","138","844266911.47399902",37],
      ["2519","1828.6980000000001","1900","145","830299312.30719602",38],
      ["2519","2226.4630000000002","2300","162","816211885.47835302",39],
      ["1710","9490.2690000000002","9636.82","803","801954353.413396",40]
    ]},
    {"title":"Workbook buffer examples","headers":["Route ID","From measure","To measure","Structure type","Buffer size (ft)","Distance from asset (ft)"],"rows":[
      ["2519","2100","2126.9639999999999","Playground","1640.4199470000001","2.3824222544784899",45],
      ["2519","2100","2126.9639999999999","Playground","1640.4199470000001","6.59959014650022",46],
      ["2519","2100","2126.9639999999999","Unoccupied","1640.4199470000001","14.524741374915999",47],
      ["2519","2100","2126.9639999999999","School","1640.4199470000001","33.349909424303398",48],
      ["2519","2100","2126.9639999999999","Playground","1640.4199470000001","69.183401962290802",49],
      ["2519","2100","2126.9639999999999","Unoccupied","1640.4199470000001","104.254124745925",50],
      ["2519","2100","2126.9639999999999","Commercial","1640.4199470000001","108.20299470453701",51],
      ["2519","2100","2126.9639999999999","MultistoryResidential","1640.4199470000001","123.849744777729",52],
      ["2519","2100","2126.9639999999999","Playground","1640.4199470000001","125.47567213884101",53],
      ["2519","2100","2126.9639999999999","Playground","1640.4199470000001","149.18356196310299",54]
    ]}
  ]},
  "scenario-property-damage": {sheet:"SA - Prop Damage",tables:[
    {"title":"Maximum consequence by scenario","headers":["PLI (RU)","PLNI (RU)","MLI (RU)","MLNI (RU)","LLI (RU)","LLNI (RU)","RI (RU)","RNI (RU)"],"note":"Raw workbook maxima. RU displays the source monetary amounts without conversion.","rows":[
      ["100000","1000","500000","2200","1000000","2200","50443763.753737502","13300",12]
    ]},
    {"title":"Top 10 segments: rupture with ignition","headers":["Route ID","From measure","To measure","Structures","Consequence (RU)"],"note":"The worksheet repeats a fatality-specific heading for its extra metric. That column is omitted here because its meaning is ambiguous.","rows":[
      ["2721","0","4.88","517","50443763.753737502",31],
      ["2722","0","2.67","516","47886717.096036598",32],
      ["2722","2.67","6","516","47886717.096036598",33],
      ["2723","0","4","516","47799400.683556601",34],
      ["2728","0","6","516","47617297.367219098",35],
      ["2723","4","4.88","516","46661147.645790003",36],
      ["2536","15300","15478.793","248","41492660.588819899",37],
      ["2946","42300","42400","934","39722657.800464101",38],
      ["2574","42200","42500","1003","39030195.068185799",39],
      ["2946","42400","42500","909","38796468.787873298",40]
    ]},
    {"title":"Workbook buffer examples","headers":["Route ID","From measure","To measure","Structure type","Buffer size (ft)","Distance from asset (ft)"],"rows":[
      ["2721","0","4.88","Shed","1640.4199470000001","12.214022166286901",45],
      ["2721","0","4.88","Shed","1640.4199470000001","66.114893030308906",46],
      ["2721","0","4.88","Unoccupied","1640.4199470000001","312.70349987390898",47],
      ["2721","0","4.88","Residential","1640.4199470000001","347.10112630283999",48],
      ["2721","0","4.88","Unoccupied","1640.4199470000001","360.84093826645397",49],
      ["2721","0","4.88","Shed","1640.4199470000001","369.50998373349199",50],
      ["2721","0","4.88","Unoccupied","1640.4199470000001","396.915285675343",51],
      ["2721","0","4.88","Institutional","1640.4199470000001","405.52617242330899",52],
      ["2721","0","4.88","Unoccupied","1640.4199470000001","428.223245083211",53],
      ["2721","0","4.88","Unoccupied","1640.4199470000001","458.47018506086198",54]
    ]}
  ]}
};
