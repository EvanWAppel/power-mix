// @ts-nocheck -- DOM glue carried over from the artifact; parity-tested by tests/golden.test.js.
// Typed modules: data.js, model.js. TASKS T-17 tightens this file.

const T=4425.029,FIX=29.690,$=i=>document.getElementById(i);
const REF=[
["gen25","EIA, Electric Power Annual: net generation by source, 2025","https://www.eia.gov/electricity/annual/html/epa_01_01.html"],
["cap","EIA, Electric Power Annual: existing capacity by source, 2025","https://www.eia.gov/electricity/annual/html/epa_04_03.html"],
["cff","EIA, Electric Power Annual: capacity factors, fossil plants, 2025","https://www.eia.gov/electricity/annual/html/epa_04_08_a.html"],
["cfn","EIA, Electric Power Annual: capacity factors, non-fossil plants, 2025","https://www.eia.gov/electricity/annual/html/epa_04_08_b.html"],
["opex","EIA, Electric Power Annual: plant operating expenses, 2025","https://www.eia.gov/electricity/annual/html/epa_08_04.html"],
["price","EIA, Electric Power Annual: cost of fossil fuels for power plants, 2025","https://www.eia.gov/electricity/annual/html/epa_07_04.html"],
["heat","EIA, Electric Power Annual: average heat rates, 2025","https://www.eia.gov/electricity/annual/html/epa_08_01.html"],
["rev","EIA, Electric Power Annual: revenue from electricity sales, 2025","https://www.eia.gov/electricity/annual/html/epa_02_03.html"],
["laz","Lazard, Levelized Cost of Energy+, July 2026","https://www.lazard.com/media/kcfconhf/lazards-lcoeplus_vf.pdf"],
["aeo","EIA, Assumptions to the Annual Energy Outlook 2025: Electricity Market Module","https://docs.catalyst.coop/pudl/en/stable/_downloads/fcef77222b0e504440dfa03fa3984d08/eiaaeo_2025_electricity_market_assumptions.pdf"],
["hook","Berkeley Lab, Generator Interconnection Costs in non-ISO Balancing Authorities","https://emp.lbl.gov/publications/generator-interconnection-costs-0"],
["pjm","PJM, ELCC Class Ratings for the 2029/2030 Base Residual Auction","https://www.pjm.com/-/media/DotCom/planning/res-adeq/elcc/29-30-bra-elcc-class-ratings.pdf"],
["rff","Resources for the Future, Decommissioning US Power Plants, 2017","https://www.ourenergypolicy.org/wp-content/uploads/2017/10/RFF-Rpt-Decommissioning-Power-Plants.pdf"],
["nrc","Nuclear Regulatory Commission, Backgrounder on Decommissioning Nuclear Power Plants","https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-decommissioning-nuclear-power-plants"],
["co2","EIA, How much carbon dioxide is produced per kilowatthour? (2023 data)","https://www.eia.gov/tools/faqs/faq.php?id=74&t=11"],
["land","Lovering and others, Land-use intensity of electricity production, PLOS ONE, 2022","https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0270155"],
["census","Census Bureau, State Area Measurements","https://www.census.gov/geographies/reference-files/2010/geo/state-area.html.html"],
["gasleft","EIA, How much natural gas does the United States have? (start of 2021)","https://www.eia.gov/tools/faqs/faq.php?id=58&t=8"],
["coalleft","EIA, How much coal is left (start of 2023)","https://www.eia.gov/energyexplained/coal/how-much-coal-is-left.php"],
["burn","EIA, Fuel used to generate a kilowatthour (2022 data)","https://www.eia.gov/tools/FAQS/faq.php?id=667&t=3"],
["ures","EIA, US Uranium Reserves Estimates (2008)","https://www.eia.gov/uranium/reserves/index.php"],
["umar","EIA, 2025 Uranium Marketing Annual Report","https://www.eia.gov/uranium/marketing/pdf/umar.pdf"],
["redbook","World Nuclear News on the OECD and IAEA Red Book of uranium resources, 2025","https://www.world-nuclear-news.org/articles/invest-now-to-secure-long-term-uranium-future-red-book-says"],
["nrel","NREL, Renewable Energy Technical Potential and Supply Curves, 2024 edition","https://nrel.gov/docs/fy25osti/91900.pdf"],
["doehydro","Department of Energy, Quadrennial Technology Review 2015: Hydropower","https://www.energy.gov/sites/default/files/2015/12/f27/QTR2015-4L-Hydropower.pdf"],
["geoconv","USGS, Geothermal energy and how USGS science could help harness it","https://www.usgs.gov/news/featured-story/its-a-hot-topic-geothermal-energy-and-how-usgs-science-could-help-harness-it"],
["egs","USGS, Enhanced Geothermal Systems Assessment for the Great Basin, 2025","https://pubs.usgs.gov/fs/2025/3027/fs20253027.pdf"],
["btr","Department of Energy, 2023 Billion-Ton Report: executive summary","https://www.energy.gov/sites/default/files/2024-03/beto-2023-billion-ton-report_0-exec-sum_0.pdf"],
["gen","EIA, How electricity is generated","https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php"],
["ccgt","EIA, Today in Energy: how combined-cycle gas plants are used","https://www.eia.gov/todayinenergy/detail.php?id=61444"],
["loss","EIA, Today in Energy: energy lost in generating electricity","https://www.eia.gov/todayinenergy/detail.php?id=44436"],
["gasenv","EIA, Natural gas and the environment","https://www.eia.gov/energyexplained/natural-gas/natural-gas-and-the-environment.php"],
["coalenv","EIA, Coal and the environment","https://www.eia.gov/energyexplained/coal/coal-and-the-environment.php"],
["ash","EPA, Coal Ash Basics","https://www.epa.gov/coalash/coal-ash-basics"],
["pwr","EIA, Types of nuclear reactors","https://www.eia.gov/energyexplained/nuclear/nuclear-power-plants-types-of-reactors.php"],
["nucenv","EIA, Nuclear power and the environment","https://www.eia.gov/energyexplained/nuclear/nuclear-power-and-the-environment.php"],
["spent","University of Michigan, Nuclear Energy Factsheet","https://css.umich.edu/publications/factsheets/energy/nuclear-energy-factsheet"],
["hydro","EIA, Hydropower explained","https://www.eia.gov/energyexplained/hydropower/"],
["hydroenv","EIA, Hydropower and the environment","https://www.eia.gov/energyexplained/hydropower/hydropower-and-the-environment.php"],
["glen","USGS, Water temperature below Glen Canyon Dam, Fact Sheet 2013-3104","https://pubs.usgs.gov/fs/2013/3104/pdf/fs2013-3104.pdf"],
["bioeia","EIA, Today in Energy: electricity from biomass and waste, 2016","https://www.eia.gov/todayinenergy/detail.php?id=33872"],
["bioenv","EIA, Biomass and the environment","https://www.eia.gov/energyexplained/biomass/biomass-and-the-environment.php"],
["biochp","EPA, Biomass Combined Heat and Power Catalog of Technologies","https://archive.epa.gov/epa/sites/production/files/2015-08/documents/biomass_combined_heat_and_power_chp_catalog_of_technologies_122.pdf"],
["biores","EPA, Biomass Combined Heat and Power Catalog: biomass resources","https://www.epa.gov/sites/default/files/2015-07/documents/biomass_combined_heat_and_power_catalog_of_technologies_3._biomass_resources.pdf"],
["mano","Manomet Center for Massachusetts, Biomass Sustainability and Carbon Policy Study: executive summary","https://www.mass.gov/doc/manometbiomassreportexecutivesummarypdf/download"],
["geoplant","EIA, Geothermal power plants","https://www.eia.gov/energyexplained/geothermal/geothermal-power-plants.php"],
["geoenv","EIA, Geothermal energy and the environment","https://www.eia.gov/energyexplained/geothermal/geothermal-energy-and-the-environment.php"],
["geofut","EIA, Today in Energy: enhanced geothermal systems","https://www.eia.gov/TodayinEnergy/detail.php?id=67204"],
["quake","USGS, Why are there so many earthquakes in the Geysers area?","https://www.usgs.gov/faqs/why-are-there-so-many-earthquakes-geysers-area-northern-california?page=0"],
["cbo","Congressional Budget Office, Geothermal Energy as a Source of Electric Power, December 2026","https://www.cbo.gov/system/files/2026-12/62616-geothermal.pdf"],
["windhow","Department of Energy, How a Wind Turbine Works","https://www.energy.gov/eere/wind/inside-wind-turbine-0"],
["windrpt","Berkeley Lab, Land-Based Wind Market Report 2024: executive summary","https://eta-publications.lbl.gov/sites/default/files/land-based_wind_market_report_2024_edition_executive_summary.pdf"],
["windenv","EIA, Wind energy and the environment","https://www.eia.gov/energyexplained/wind/wind-energy-and-the-environment.php"],
["windend","Department of Energy, Wind Energy End-of-Service Guide","https://www.energy.gov/cmei/systems/windexchange/wind-energy-end-service-guide"],
["birds","E&E News on Fish and Wildlife Service bird death estimates, 2025","https://www.eenews.net/articles/wind-turbines-arent-the-biggest-threat-to-birds/"],
["neg","Berkeley Lab, Plentiful electricity turns wholesale prices negative","https://emp.lbl.gov/publications/plentiful-electricity-turns-wholesale"],
["pv","EIA, Photovoltaics and electricity","https://www.eia.gov/energyexplained/solar/photovoltaics-and-electricity.php"],
["solrpt","Berkeley Lab, Utility-Scale Solar, 2026 edition","https://eta-publications.lbl.gov/sites/default/files/2026-10/utility_scale_solar_2026_edition_slides.pdf"],
["solenv","EIA, Solar energy and the environment","https://www.eia.gov/energyexplained/solar/solar-energy-and-the-environment.php"],
["pvlca","NREL, life cycle assessment of a US utility-scale solar farm","https://www.nrel.gov/docs/fy24osti/87372.pdf"],
["agri","Department of Energy, The potential of agrivoltaics","https://www.energy.gov/cmei/systems/articles/potential-agrivoltaics-us-solar-industry-farmers-and-communities"],
["ipcc","IPCC 2014 lifetime emissions medians, as tabulated by Wikipedia","https://en.wikipedia.org/wiki/Life-cycle_greenhouse_gas_emissions_of_energy_sources"],
["water","Macknick and others, Water consumption factors for electricity generating technologies, 2012","https://openei.org/datasets/files/969/pub/1748-9326_7_4_045802.pdf"],
["owid","Our World in Data, What are the safest and cleanest sources of energy?","https://ourworldindata.org/safest-sources-of-energy"],
["turb","Utility Dive on gas turbine waits and prices, 2026","https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/813385/"],
["coalret","EIA, Today in Energy: coal plants with higher operating costs retire first","https://www.eia.gov/todayinenergy/detail.php?id=42155"],
["coal25","EIA, Today in Energy: coal retirements in 2025","https://www.eia.gov/todayinenergy/detail.php?id=67427"],
["wna","World Nuclear Association, Economics of Nuclear Power","https://world-nuclear.org/information-library/economic-aspects/economics-of-nuclear-power"],
["vogtle","Inside Climate News on Plant Vogtle, May 2026","https://insideclimatenews.org/news/10052026/plant-vogtle-nuclear-debate-two-years-after-completion/"],
["drought","EIA, Today in Energy: drought and hydropower, 2024","https://www.eia.gov/todayinenergy/detail.php?id=63664"],
["tax","Crux, guide to the 48E and 45Y tax credits, 2026","https://www.crux.com/blog/tech-neutral-tax-credits"],
["ccs","IEA Greenhouse Gas R&D Programme on NETL’s cost estimates for plants with carbon capture","https://ieaghg.org/insights/netls-updated-performance-and-cost-estimates-for-carbon-capture-equipped-power-generation/"],
["leak","International Energy Agency, Global Methane Tracker 2023: oil and gas operations","https://www.iea.org/reports/global-methane-tracker-2023/strategies-to-reduce-emissions-from-oil-and-gas-operations"],
["tune","EIA, Analysis of Heat Rate Improvement Potential at Coal-Fired Power Plants","https://www.eia.gov/analysis/studies/powerplants/heatrate/"],
["c2n","Department of Energy, Could the nation’s coal plant sites help drive a clean energy transition?","https://www.energy.gov/ne/articles/could-nations-coal-plant-sites-help-drive-clean-energy-transition"],
["ashuse","National Ready Mixed Concrete Association newsletter, coal ash recycling in 2024","https://www.naylornetwork.com/nrc-nwl/articles/print.asp?aid=908375"],
["uprate","EIA, Today in Energy: planned nuclear uprates","https://www.eia.gov/todayinenergy/detail.php?id=68644"],
["uprise","Department of Energy, The nation’s nuclear reactor fleet is on the rise","https://www.energy.gov/ne/articles/nations-nuclear-reactor-fleet-rise"],
["lift","Department of Energy, Advanced Nuclear Liftoff update, 2024","https://liftoff.energy.gov/wp-content/uploads/2024/09/Nuclear-Liftoff-Update-Summary-Presentation.pdf"],
["pnnl","Pacific Northwest National Laboratory, New life for used nuclear fuel","https://www.pnnl.gov/news-media/new-life-used-nuclear-fuel"],
["fish","Oak Ridge National Laboratory, Salmon survival and cleaner hydropower","https://www.ornl.gov/news/salmon-survival-cleaner-hydropower-focus-ornl-research/"],
["shasta","Bureau of Reclamation, Shasta Dam temperature control device","https://www.usbr.gov/mp/ncao/tcd.html"],
["chp","EPA, Combined heat and power benefits","https://www.epa.gov/chp/chp-benefits"],
["beccs","NETL, analysis of burning biomass with coal and capturing the carbon, 2021","https://www.netl.doe.gov/projects/files/NETL-TEA-LCA-BECCS-July-2021.pdf"],
["fervo","POWER magazine on Fervo’s Cape Station, 2026","https://www.powermag.com/fervos-cape-station-starts-commercial-operations-marking-major-enhanced-geothermal-milestone/"],
["shot","Department of Energy, Enhanced Geothermal Shot","https://www.energy.gov/articles/doe-launches-new-energy-earthshot-slash-cost-geothermal-power"],
["geoeff","PAM Review, meta-study of geothermal power plant efficiency worldwide","https://epress.lib.uts.edu.au/student-journals/index.php/PAMR/article/view/1420"],
["repow","EIA, Today in Energy: repowering wind turbines, 2017","https://www.eia.gov/todayinenergy/detail.php?id=33632"],
["bats","USGS, A decade of curtailment studies on bats and wind turbines","https://www.usgs.gov/publications/a-decade-curtailment-studies-demonstrates-a-consistent-and-effective-strategy-reduce"],
["smart","Department of Energy OSTI, smart curtailment for bats at wind farms","https://www.osti.gov/biblio/2212448"],
["paint","Audubon, Can black paint help birds avoid wind turbines?","https://audubon.org/news/can-black-paint-help-birds-avoid-wind-turbines"],
["windcss","University of Michigan, Wind Energy Factsheet","https://css.umich.edu/publications/factsheets/energy/wind-energy-factsheet"],
["tandem","LONGi, 34.85% tandem cell record, 2025","https://www.longi.com/us/news/longi-world-record-crystalline-silicon-perovskite/"],
["pvrec","EPA, Solar panel recycling","https://www.epa.gov/hw/solar-panel-recycling"],
["home","EIA, How much electricity does an American home use? (2022 data)","https://www.eia.gov/tools/faqs/faq.php?id=97&t=3"],
["plants","EIA, Electric Power Annual: number of power plants by source, 2025","https://www.eia.gov/electricity/annual/html/epa_04_01.html"]];
const RN=Object.fromEntries(REF.map((x,i)=>[x[0],i+1])),esc=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
// [[key]] or [[key,key]] in any text becomes numbered links to the reference list
const cite=t=>t.replace(/\[\[([\w,]+)\]\]/g,(m,k)=>`<sup class="c">${k.split(',').map(x=>`<a href="#ref-${RN[x]}" title="${esc(REF[RN[x]-1][1])}" aria-label="Source ${RN[x]}">${RN[x]}</a>`).join(', ')}</sup>`);
for(const e of document.querySelectorAll('.ct'))e.innerHTML=cite(e.innerHTML);
$('refs').innerHTML=REF.map((x,i)=>`<li id="ref-${i+1}"><a href="${esc(x[2])}">${esc(x[1])}</a></li>`).join('');
// g: 2025 TWh, c: GW, f: capacity factor, r: $/MWh to run, k: $/kW low/high, d: $/kW to close, e: dependable share, y: life, co: t CO2/MWh
const S=[
{id:'gas',n:'Gas',g:1811.004,c:513.4,f:.587,r:42,k:[1450,2100],d:20,e:.75,y:30,co:.435},
{id:'coal',n:'Coal',g:734.928,c:168.6,f:.488,r:51,k:[3495,7405],d:157,e:.84,y:40,co:1.048},
{id:'nuclear',n:'Nuclear',g:785.304,c:98.4,f:.911,r:31,k:[12300,17570],d:341,e:.96,y:70,co:0},
{id:'hydro',n:'Hydro',g:241.303,c:80,f:.344,r:16.4,k:[3090,3090],d:0,e:.34,y:50,co:0},
{id:'biomass',n:'Biomass',g:45.293,c:11.1,f:.566,r:75.9,k:[4571,4571],d:0,e:.75,y:30,co:0},
{id:'geothermal',n:'Geothermal',g:15.628,c:2.7,f:.659,r:19.5,k:[5135,6635],d:0,e:.9,y:25,co:0},
{id:'wind',n:'Wind',g:461.577,c:159,f:.338,r:10.9,k:[1900,2750],d:68,e:.37,y:30,co:0},
{id:'solar',n:'Solar',g:300.303,c:153.3,f:.24,r:8.2,k:[1250,1850],d:76,e:.07,y:35,co:0}];
const B=S.map(s=>s.g/T*100),FP=FIX/T*100,MAX=75,HOOK=194,BAT=[270,365],BE=.57,RATE=.07;
let v=[...B],hist=[],firm=true;
const crf=y=>RATE/(1-(1+RATE)**-y),mid=a=>(a[0]+a[1])/2,sum=a=>a.reduce((x,y)=>x+y,0);
const total=a=>sum(a)+FP;
function model(a,bat=firm){
 let L=[],lostF=0,gainF=0,lostE=0,gainE=0,gw=0,pay=0,run=0,co=0;
 S.forEach((s,i)=>{const e=a[i]*T/100,d=e-s.g;run+=e*s.r/1000;co+=e*s.co;
  if(d>.01){const w=d/(s.f*8.76);gw+=w;gainF+=w*s.e;gainE+=d;const c=s.k.map(k=>w*k/1000);L.push({t:`Build ${s.n.toLowerCase()}`,w,c,q:land(i,a[i])-land(i,B[i])});pay+=(mid(c)+w*HOOK/1000)*crf(s.y)}
  if(d<-.01){const w=-d/s.g*s.c;lostF+=w*s.e;lostE-=d;L.push({t:`Close ${s.n.toLowerCase()}`,w,c:[w*s.d/1000,w*s.d/1000],x:1,q:land(i,a[i])-land(i,B[i])})}});
 if(gw)L.push({t:'Connect new plants to the grid',w:gw,c:[gw*HOOK/1000,gw*HOOK/1000]});
 const need=lostE?Math.max(0,lostF*Math.min(1,gainE/lostE)-gainF)/BE:0;
 let bw=0;if(bat&&need>.05){bw=need;const c=BAT.map(k=>need*4*k/1000);L.push({t:'Build batteries',w:need,c});pay+=mid(c)*crf(20)}
 const lo=sum(L.map(l=>l.c[0])),hi=sum(L.map(l=>l.c[1]));
 return{L,bw,lo,hi,mid:(lo+hi)/2,run,co,pay}}
const money=b=>{if(Math.abs(b)<.05)return'$0';const n=Math.abs(b),s=b<0&&n>=.05?'−':'';return s+(n>=999.5?`$${(n/1000).toFixed(n>=9995?0:1)}T`:n>=9.95||n<.05?`$${Math.round(n)}B`:`$${n.toFixed(1)}B`)};
const range=c=>Math.abs(c[1]-c[0])<.05?'':`${money(c[0])} to ${money(c[1])}`;
const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:x<10?1:0});
const sg=d=>(d>0?'+':'−')+Math.abs(d).toFixed(1);
const pts=x=>`${x.toFixed(1)} ${x.toFixed(1)==='1.0'?'point':'points'}`;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const BASE=model(B);

// land: ha per TWh a year [land used, with spacing]; limits in TWh a year
const LU={gas:[410,1900],coal:[1000,1000],nuclear:[7.1,7.1],hydro:[650,650],biomass:[130,130],geothermal:[45,45],wind:[130,12000],solar:[2000,2000]},SF=107639,SQMI=27878400;
let space=false;
const land=(i,p)=>p*T/100*LU[S[i].id][+space]*SF,landAll=a=>sum(a.map((p,i)=>land(i,p)));
const LIM={hydro:241.3+347+31,geothermal:39*.659*8.76,biomass:45.3+350*1.2},EGS=(39+135)*.659*8.76,LP=k=>LIM[k]/T*100;
const ST=[['Rhode Island',1545],['Delaware',2489],['Connecticut',5543],['New Jersey',8723],['Maryland',12406],['West Virginia',24230],['South Carolina',32020],['Indiana',36420],['Ohio',44826],['Illinois',57914],['Washington state',71298],['Minnesota',86936],['Colorado',104094],['Nevada',110572],['New Mexico',121590],['Montana',147040],['California',163695],['Texas',268596],['Alaska',665384]];
const like=q=>{const m=q/SQMI,b=ST.reduce((x,y)=>Math.abs(Math.log(y[1]/m))<Math.abs(Math.log(x[1]/m))?y:x),k=m/b[1];return k<.5?`less than half of ${b[0]}`:k>1.5?`more than ${b[0]}`:`${k<.93?'a little smaller than':k>1.07?'a little larger than':'about the size of'} ${b[0]}`};
const sq=q=>{const n=Math.abs(q);return n>=9.995e11?`${(n/1e12).toFixed(2)} trillion`:n>=9.95e9?`${Math.round(n/1e9)} billion`:n>=9.995e8?`${(n/1e9).toFixed(1)} billion`:n<5e5?'0':`${num(n/1e6)} million`};
const sqs=q=>sq(q).replace(' trillion','T').replace(' billion','B').replace(' million','M');

// radar
const svg=$('radar');let G={};
svg.innerHTML=`<g id="rings"></g><polygon id="now" style="fill:var(--hot)"></polygon><g id="spk"></g><polygon id="was" style="fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4"></polygon><g id="lm"></g><g id="rl"></g><g id="lb"></g>`+
 S.map((s,i)=>`<g class="h" id="h-${s.id}" data-i="${i}" tabindex="0" role="slider" aria-label="${s.n}, percent of 2025 power" aria-valuemin="0" aria-valuemax="${MAX}"><circle class="hit" r="24"></circle><circle class="dot" r="9"></circle></g>`).join('');
const ang=i=>(-112.5+i*45)*Math.PI/180,HUB=.17;
const rad=p=>G.R*(HUB+(1-HUB)*Math.sqrt(p/MAX)),pt=(i,r)=>[G.x+r*Math.cos(ang(i)),G.y+r*Math.sin(ang(i))];
const poly=f=>S.map((s,i)=>pt(i,f(i)).map(n=>n.toFixed(1)).join()).join(' ');
function size(){const w=svg.clientWidth;if(!w)return;const m=w<480?66:92,R=Math.min((w/2-m)/.924,300);
 G={w,R,x:w/2,y:R+52,H:2*R+104};svg.setAttribute('height',G.H);svg.setAttribute('viewBox',`0 0 ${w} ${G.H}`);
 const RG=[0,5,15,30,50,75];
 $('rings').innerHTML=RG.map(p=>`<polygon points="${poly(()=>rad(p))}" style="fill:none;stroke:var(--line);stroke-width:1.5"></polygon>`).join('');
 $('spk').innerHTML=S.map((s,i)=>{const a=pt(i,rad(0)),b=pt(i,R);return`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:var(--ink);opacity:.22"></line>`}).join('');
 $('rl').innerHTML=RG.slice(R<150?2:1).map(p=>{const y=G.y+rad(p)*Math.cos(Math.PI/8);return`<text class="rg" x="${G.x}" y="${y-4}" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${p}%</text>`}).join('');
 $('lm').innerHTML=S.map((s,i)=>{if(!LIM[s.id])return'';const[x,y]=pt(i,rad(LP(s.id))),a=ang(i)+Math.PI/2,k=13;return`<line x1="${x-k*Math.cos(a)}" y1="${y-k*Math.sin(a)}" x2="${x+k*Math.cos(a)}" y2="${y+k*Math.sin(a)}" style="stroke:var(--ink);stroke-width:5"><title>Rough US limit for ${s.n.toLowerCase()}: ${LP(s.id).toFixed(0)}%</title></line>`}).join('');
 $('was').setAttribute('points',poly(i=>rad(B[i])));radar()}
function radar(){if(!G.R)return;$('now').setAttribute('points',poly(i=>rad(v[i])));
 $('lb').innerHTML=S.map((s,i)=>{const c=Math.cos(ang(i)),q=Math.sin(ang(i)),top=Math.abs(q)>.8,[x0,y]=pt(i,G.R+(top?14:12)),x=x0+(top&&G.w<=480?(c>0?20:-20):0),d=v[i]-B[i],an=top?'middle':c>0?'start':'end',
  y0=top?(q<0?y-20:y+14):y-4,ch=Math.abs(d)>=.05?` (${sg(d)})`:'';
  return`<text class="nm" x="${x}" y="${y0}" text-anchor="${an}">${s.n}</text><text x="${x}" y="${y0+18}" text-anchor="${an}">${v[i].toFixed(1)}%${top||G.w>480?ch:''}</text>${!top&&G.w<=480&&ch?`<text class="rg" x="${x}" y="${y0+35}" text-anchor="${an}">${sg(d)}</text>`:''}`}).join('');
 S.forEach((s,i)=>{const h=$('h-'+s.id),[x,y]=pt(i,rad(v[i]));h.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);h.setAttribute('aria-valuenow',v[i].toFixed(1));h.setAttribute('aria-valuetext',`${v[i].toFixed(1)}%, was ${B[i].toFixed(1)}% in 2025`)})}

// state
const push=()=>{hist.push([...v]);if(hist.length>60)hist.shift()};
function set(i,p,snap){p=Math.max(0,Math.min(MAX,p));
 if(snap){const full=100-(total(v)-v[i]);if(Math.abs(p-B[i])<.35)p=B[i];else if(Math.abs(p-full)<.6&&full>=0&&full<=MAX)p=full}
 v[i]=p;draw()}
const step=(i,d)=>{push();let p=v[i]+d;if((v[i]-B[i])*(p-B[i])<-1e-9||Math.abs(p-B[i])<.02)p=B[i];set(i,p)};
let on=-1;
svg.addEventListener('pointerdown',e=>{const h=e.target.closest('.h');if(!h)return;on=+h.dataset.i;push();h.classList.add('on');h.focus({focusVisible:false});svg.setPointerCapture(e.pointerId);e.preventDefault()});
svg.addEventListener('pointermove',e=>{if(on<0)return;const b=svg.getBoundingClientRect(),r=(e.clientX-b.left-G.x)*Math.cos(ang(on))+(e.clientY-b.top-G.y)*Math.sin(ang(on)),u=Math.max(0,(r/G.R-HUB)/(1-HUB));set(on,u*u*MAX,true)});
for(const t of['pointerup','pointercancel'])svg.addEventListener(t,()=>{if(on<0)return;$('h-'+S[on].id).classList.remove('on');on=-1;
 const l=hist.at(-1);if(l&&l.every((x,i)=>x===v[i])){hist.pop();draw()}});
svg.addEventListener('keydown',e=>{const h=e.target.closest('.h');if(!h)return;const i=+h.dataset.i,k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[e.key];
 if(k){step(i,k);e.preventDefault()}else if(e.key==='Home'){push();set(i,0);e.preventDefault()}});

const ix=n=>S.findIndex(s=>s.id===n);
const move=(from,share,to)=>{const a=[...B],i=ix(from),d=a[i]*share;a[i]-=d;for(const k in to)a[ix(k)]+=d*to[k];return a};
const PRE=[['Replace coal with gas',()=>move('coal',1,{gas:1})],['Replace coal with wind and solar',()=>move('coal',1,{wind:.5,solar:.5})],['Move half of gas to nuclear',()=>move('gas',.5,{nuclear:1})]];
$('pre').innerHTML=PRE.map((p,i)=>`<button id="p${i}" data-i="${i}">${p[0]}</button>`).join('');
$('pre').onclick=e=>{const b=e.target.closest('button');if(b){push();v=PRE[b.dataset.i][1]();draw()}};
$('undo').onclick=()=>{if(hist.length){v=hist.pop();draw()}};
$('reset').onclick=()=>{push();v=[...B];draw()};
$('firm').onchange=e=>{firm=e.target.checked;draw()};
$('gap').onchange=e=>{space=e.target.checked;draw()};
$('lands').innerHTML=S.map(s=>`<div class="lr" id="l-${s.id}"><span>${s.n}</span><span class="bar"><i></i><u></u></span><span class="v"></span></div>`).join('');


// illustrations, viewBox 480 x 320, ground line at y=230
const A={
 bg:(g=230)=>`<rect y="${g}" width="480" height="${320-g}" fill="var(--gnd)"/><rect y="${g+44}" width="480" height="90" fill="var(--gnd2)"/>`,
 m:(n,x,y)=>`<g class="m"><circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y+5.5}">${n}</text></g>`,
 // steam turbine with its generator; (x,y) is the left end of the shaft
 tg:(x,y)=>`<rect x="${x}" y="${y-3}" width="116" height="6" fill="var(--dk)"/><path d="M${x+6} ${y-12}L${x+58} ${y-30}V${y+30}L${x+6} ${y+12}Z" fill="var(--st)"/><path d="M${x+16} ${y-15}V${y+15}M${x+27} ${y-19}V${y+19}M${x+38} ${y-23}V${y+23}M${x+49} ${y-27}V${y+27}" stroke="var(--dk)" stroke-width="3"/><rect x="${x+72}" y="${y-24}" width="44" height="48" rx="5" fill="var(--dk)"/><path d="M${x+97} ${y-16}l-12 18h9l-3 14 12-18h-9z" fill="var(--hot)"/>`,
 py:(x,y=230,h=112)=>`<path d="M${x-15} ${y}L${x-3} ${y-h}H${x+3}L${x+15} ${y}M${x-12} ${y-22}L${x+8} ${y-52}M${x+12} ${y-22}L${x-8} ${y-52}M${x-21} ${y-h+18}H${x+21}M${x-17} ${y-h+36}H${x+17}" fill="none" stroke="var(--dk)" stroke-width="3"/><path d="M${x+21} ${y-h+18}Q${x+50} ${y-h+34} ${x+90} ${y-h+26}" fill="none" stroke="var(--dk)" stroke-width="2"/>`,
 fl:(d,c)=>`<path d="${d}" fill="none" stroke="var(--dk)" stroke-width="11" stroke-linejoin="round"/><path class="fl" d="${d}" style="stroke:var(--${c})"/>`,
 wire:d=>`<path d="${d}" fill="none" stroke="var(--dk)" stroke-width="2.5"/>`,
 fire:(x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 0C-20 0-24-18-14-32-12-22-6-22-6-28-6-42 4-46 6-58 20-44 26-28 22-14 19-4 10 0 0 0Z" fill="var(--hot)"/><path transform="translate(${x+1} ${y}) scale(${k*.5})" d="M0 0C-20 0-24-18-14-32-12-22-6-22-6-28-6-42 4-46 6-58 20-44 26-28 22-14 19-4 10 0 0 0Z" fill="#ffc83d"/>`,
 puff:(x,y,o=1)=>`<g fill="var(--pl)" opacity="${o}"><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x+18}" cy="${y-13}" r="17"/><circle cx="${x+42}" cy="${y-20}" r="20"/></g>`,
 tree:(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-4" y="-18" width="8" height="18" fill="var(--gnd2)"/><path d="M0-86L24-48H13L30-16H-30L-13-48H-24Z" fill="var(--gr)"/></g>`,
 hall:(x,w,h=96)=>`<rect x="${x}" y="${230-h}" width="${w}" height="${h}" fill="var(--pl)"/><path d="M${x-6} ${230-h}H${x+w+6}V${220-h}H${x-6}Z" fill="var(--dk)"/>`
};
const PL=[
{id:'gas',lead:'A combined-cycle plant gets electricity from the same gas twice.[[gen]] That makes it the most efficient common type of gas plant.[[ccgt]]',st:['Air is squeezed and mixed with gas, then burned.','The hot gases spin a turbine and its generator, much like a jet engine.[[gen]]','What’s left of the heat boils water in tall pipes.','That steam spins a second turbine, usually with its own generator.[[gen]]'],
 d:()=>A.bg()+A.hall(20,236,112)+A.hall(262,112,150)
 +`<path d="M34 184L74 170V214L34 200Z" fill="var(--st)"/><path d="M44 181V203M54 177V207M64 174V210" stroke="var(--dk)" stroke-width="3"/><rect x="74" y="170" width="44" height="44" fill="var(--dk)"/>`+A.fire(95,212,.62)
 +`<path d="M118 180L166 158V226L118 204Z" fill="var(--st)"/><path d="M128 176V208M140 170V214M152 165V219" stroke="var(--dk)" stroke-width="3"/><rect x="166" y="189" width="20" height="6" fill="var(--dk)"/><rect x="186" y="170" width="44" height="44" rx="5" fill="var(--dk)"/><path d="M211 176l-12 18h9l-3 14 12-18h-9z" fill="var(--hot)"/>`
 +A.fl('M142 160V138H284V206H350','hot')+A.fl('M96 290V218','hot')+`<path d="M0 290H96" stroke="var(--dk)" stroke-width="11"/><path class="fl" d="M0 290H96" style="stroke:var(--hot)"/>`
 +`<path d="M302 104V200M316 104V200M330 104V200M302 104H330" fill="none" stroke="var(--wa)" stroke-width="7"/><rect x="344" y="36" width="24" height="170" fill="var(--st)"/><rect x="344" y="48" width="24" height="10" fill="var(--hot)"/>`+A.puff(362,26,.7)
 +`<g transform="translate(262 -6) scale(1)"></g>`+`<rect x="384" y="150" width="96" height="80" fill="var(--pl)"/><rect x="380" y="142" width="104" height="9" fill="var(--dk)"/><g transform="translate(386 192) scale(.76)">${A.tg(0,0)}</g>`+A.fl('M330 104H398V178','pl')
 +A.m(1,95,150)+A.m(2,208,152)+A.m(3,316,86)+A.m(4,434,130)},
{id:'coal',lead:'Still a sixth of US power.[[gen25]] About two thirds of the coal’s energy is lost along the way.[[loss]]',st:['Coal, usually ground to powder, is burned in a furnace.','The heat turns water in the furnace pipes to steam.[[gen]]','Steam spins the turbine and generator.[[gen]]','Cooling water turns the steam back to liquid so it can go round again. Scrubbers and filters clean the smoke before it leaves the stack.[[coalenv]]'],
 d:()=>A.bg()+`<path d="M30 230L38 24H60L68 230Z" fill="var(--st)"/><path d="M0 230Q36 164 78 230Z" fill="var(--dk)"/><path d="M52 214L118 162" stroke="var(--dk)" stroke-width="10"/><path class="fl" d="M52 214L118 162" style="stroke:var(--st)"/>`
 +`<rect x="110" y="70" width="92" height="160" fill="var(--pl)"/><path d="M104 70H208V60H104Z" fill="var(--dk)"/><rect x="122" y="92" width="68" height="130" fill="var(--dk)"/>`+A.fire(155,220,1.15)
 +`<path d="M130 212V104H142V150H154V104H166V150H178V104H184V212" fill="none" stroke="var(--wa)" stroke-width="5"/>`
 +A.puff(52,16,.8)+A.hall(222,150,104)+A.fl('M184 104H238V166','pl')+A.tg(234,184)+A.wire('M350 160V130H391')+A.py(412)
 +`<path d="M0 286Q60 276 120 286T240 286 360 286 480 286V320H0Z" fill="var(--wa)"/>`+A.fl('M262 212V240','pl')+A.fl('M246 252H172V224','wa')+A.fl('M262 304V262','wa')+A.fl('M288 262V304','wa')+`<rect x="244" y="236" width="62" height="30" rx="5" fill="var(--st)" stroke="var(--dk)" stroke-width="4"/>`
 +A.m(1,92,196)+A.m(2,155,84)+A.m(3,300,144)+A.m(4,275,251)},
{id:'nuclear',lead:'Works like a coal plant, but splitting atoms supplies the heat. It gives off no carbon dioxide while running.[[nucenv]]',st:['Uranium atoms split in the reactor core and heat water, which is kept under pressure so it can’t boil.[[pwr]]','That water stays in its own loop and passes its heat to clean water in a second loop, which boils.[[pwr]]','Steam from the second loop spins the turbine and generator.[[gen]]','A cooling tower sheds leftover heat. Some plants have none and use water from a lake, river or ocean instead.[[nucenv]]'],
 d:()=>A.bg()+`<path d="M18 230V118A74 74 0 0 1 166 118V230Z" fill="var(--st)"/><path d="M30 230V120A62 62 0 0 1 154 120V230Z" fill="var(--pl)"/>`
 +`<rect x="42" y="134" width="44" height="86" rx="20" fill="var(--dk)"/><path d="M53 168V206M64 168V206M75 168V206" stroke="var(--hot)" stroke-width="6"/><path d="M58 112V178M70 112V178" stroke="var(--st)" stroke-width="4"/>`
 +A.fl('M82 158H124V208H82','hot')+`<rect x="108" y="122" width="34" height="96" rx="16" fill="var(--wa)" stroke="var(--dk)" stroke-width="4"/><path d="M114 158H128V206H114" fill="none" stroke="var(--hot)" stroke-width="6"/>`
 +A.hall(184,146,100)+A.fl('M125 122V104H198V168','pl')+A.tg(196,186)+A.fl('M232 214V256H125V218','wa')
 +A.wire('M312 162V120H344L480 40')+`<path d="M352 230Q376 150 362 92H438Q424 150 448 230Z" fill="var(--st)"/><path d="M352 230Q376 150 362 92H384Q394 150 376 230Z" fill="var(--pl)" opacity=".55"/>`+A.puff(382,76)+A.puff(400,58)
 +A.fl('M248 214V272H400V226','wa')
 +A.m(1,64,92)+A.m(2,125,238)+A.m(3,256,146)+A.m(4,400,170)},
{id:'hydro',lead:'Falling water does the work directly. The more water and the bigger the drop, the more power.[[hydro]]',st:['A dam holds a river back and stores its water in a reservoir.[[hydro]]','Water is let into a pipe called a penstock.[[hydro]]','It pushes the blades of a turbine, which spins a generator.[[hydro]]','The water flows back to the river. None is used up here, but water drawn from deep in a reservoir can be far colder than the river in summer, which can harm native fish.[[glen]]'],
 d:()=>`<path d="M0 78H190V320H0Z" fill="var(--wa)"/><path d="M0 78Q24 72 48 78T96 78 144 78 192 78" fill="none" stroke="var(--pl)" stroke-width="4"/><path d="M0 262H200L480 292V320H0Z" fill="var(--gnd2)"/><path d="M0 52L58 78 0 98Z" fill="var(--gr)"/>`
 +`<path d="M184 56H222L318 292H184Z" fill="var(--st)"/><path d="M184 56H200V292H184Z" fill="var(--pl)" opacity=".5"/>`
 +`<path d="M316 262Q340 256 364 262T412 262 480 262V320H316Z" fill="var(--wa)"/>`+`<path d="M184 156L296 262H384" fill="none" stroke="var(--dk)" stroke-width="30"/><path d="M184 156L296 262H384" fill="none" stroke="var(--wa)" stroke-width="22"/><path class="fl" d="M176 150L296 262H384" style="stroke:var(--pl)"/>`
 +`<rect x="276" y="142" width="92" height="82" fill="var(--pl)"/><path d="M270 142H374V132H270Z" fill="var(--dk)"/><rect x="298" y="164" width="48" height="40" rx="5" fill="var(--dk)"/><path d="M326 168l-12 17h9l-3 14 12-18h-9z" fill="var(--hot)"/><rect x="319" y="204" width="6" height="50" fill="var(--dk)"/><path d="M300 250L344 274M344 250L300 274M322 246V278" stroke="var(--dk)" stroke-width="8"/>`
 +A.wire('M346 176H374V140H389')+A.py(410,262,140)+A.m(1,100,130)+A.m(2,228,196)+A.m(3,284,184)+A.m(4,424,288)},
{id:'biomass',lead:'Burns wood, paper-making waste, trash or landfill gas to make steam.[[bioeia]]',st:['Mill scraps, logging leftovers and other waste are collected as fuel.[[bioeia]]','They burn in a boiler, often on a moving grate,[[biochp]] and turn water to steam.','Steam spins the turbine and generator.[[gen]]','New growth absorbs carbon dioxide again,[[bioenv]] though for forest wood that can take decades.[[mano]]'],
 d:()=>A.bg()+A.tree(24,232,1.2)+A.tree(64,234,.85)+`<g fill="var(--gnd2)" stroke="var(--dk)" stroke-width="3"><circle cx="94" cy="219" r="11"/><circle cx="116" cy="219" r="11"/><circle cx="138" cy="219" r="11"/><circle cx="105" cy="200" r="11"/><circle cx="127" cy="200" r="11"/></g>`
 +`<path d="M146 212L186 176" stroke="var(--dk)" stroke-width="10"/><path class="fl" d="M146 212L186 176" style="stroke:var(--gnd)"/><rect x="178" y="96" width="78" height="134" fill="var(--pl)"/><path d="M172 96H262V86H172Z" fill="var(--dk)"/><rect x="188" y="112" width="58" height="112" fill="var(--dk)"/>`+A.fire(208,216,.85)+A.fire(230,216,.7)
 +`<path d="M190 218H244" stroke="var(--st)" stroke-width="5"/><path d="M194 146H240V132H194V120H246" fill="none" stroke="var(--wa)" stroke-width="5"/><rect x="190" y="30" width="18" height="56" fill="var(--st)"/>`+A.puff(202,22,.8)
 +A.hall(272,136,96)+A.fl('M244 120H288V168','pl')+A.tg(280,186)+A.wire('M396 162V136H414')+A.py(436)+A.tree(454,296,.6)+A.tree(420,300,.5)+A.tree(386,298,.55)
 +A.m(1,116,168)+A.m(2,217,154)+A.m(3,346,146)+A.m(4,346,280)},
{id:'geothermal',lead:'The boiler is the Earth itself, so conventional plants only work near tectonic plate boundaries or volcanic hotspots.[[geofut]]',st:['A well as much as 2 miles deep brings up water or steam at 300 to 700°F.[[geoplant]]','When the pressure drops, some of the hot water flashes to steam.[[geoplant]]','Steam spins the turbine and generator.[[geoplant]]','Cooled water goes back down a second well to be used again.[[geoplant]]'],
 d:()=>`<rect y="120" width="480" height="60" fill="var(--gnd)"/><rect y="164" width="480" height="60" fill="var(--gnd2)"/><path d="M0 224Q120 206 240 222T480 218V320H0Z" fill="var(--dk)"/><path d="M0 268Q120 244 240 262T480 256V320H0Z" fill="var(--hot)"/><path d="M0 298Q120 280 240 292T480 288V320H0Z" fill="#ffc83d"/>`
 +`<path d="M70 236L110 226 150 240 196 228 240 240 290 226 340 240 396 230M110 226L130 252M196 228L182 252M290 226L308 250" fill="none" stroke="var(--wa)" stroke-width="5"/>`
 +`<rect x="132" y="24" width="150" height="96" fill="var(--pl)"/><path d="M126 24H288V14H126Z" fill="var(--dk)"/><path d="M0 120L0 84 40 56 78 120Z" fill="var(--st)"/>`
 +A.fl('M96 236V72H150','hot')+`<rect x="80" y="84" width="32" height="30" rx="8" fill="var(--st)" stroke="var(--dk)" stroke-width="4"/>`+A.tg(146,72)
 +A.fl('M190 104V136H330V234','wa')+A.wire('M262 50V34H375')+A.py(396,120,104)+A.m(1,96,206)+A.m(2,96,60)+A.m(3,212,32)+A.m(4,330,186)},
{id:'wind',lead:'Wind is faster higher up,[[windhow]] so towers keep growing. The average new US turbine stands 83% taller than in the late 1990s.[[windrpt]]',st:['Wind flowing over the blades creates lift, which spins the rotor.[[windhow]]','A gearbox speeds up the slow turn of the blades.','A generator behind it makes electricity. A motor swivels the whole head to keep it facing the wind.[[windhow]]','Cables run down the tower to a transformer, which raises the voltage for the grid.[[windhow]]'],
 d:()=>{const bl=k=>`<path transform="rotate(${k})" d="M-5 0C-15-30-9-80 0-132 7-80 9-30 5 0Z" fill="var(--pl)" stroke="var(--st)" stroke-width="2"/>`;
 const tw=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 0L-9 400H9L6 0Z" fill="var(--pl)"/>${[20,140,260].map(bl).join('')}<circle r="9" fill="var(--st)"/></g>`;
 return tw(440,150,.35)+tw(300,176,.26)+A.bg(250)+`<path d="M168 120L158 252H206L196 120Z" fill="var(--pl)"/><path d="M182 136V262H322" fill="none" stroke="var(--hot)" stroke-width="5"/><path class="fl" d="M182 136V262H322" style="stroke:var(--bg);stroke-width:2.5"/>`
 +`<g transform="translate(118 108)"><g class="sp"><circle r="134" fill="none"/>${[0,120,240].map(bl).join('')}</g></g>`
 +`<path d="M122 84H262Q282 84 282 108T262 132H122Z" fill="var(--st)"/><rect x="134" y="92" width="136" height="32" fill="var(--bg)"/><rect x="112" y="105" width="90" height="7" fill="var(--dk)"/><circle cx="184" cy="108" r="14" fill="var(--st)" stroke="var(--dk)" stroke-width="4"/><circle cx="203" cy="108" r="8" fill="var(--st)" stroke="var(--dk)" stroke-width="4"/><rect x="208" y="106" width="16" height="5" fill="var(--dk)"/><rect x="222" y="94" width="42" height="28" rx="4" fill="var(--dk)"/><path d="M246 95l-9 14h7l-2 11 9-14h-7z" fill="var(--hot)"/><circle cx="118" cy="108" r="13" fill="var(--dk)"/>`
 +`<g fill="none" stroke="var(--wa)" stroke-width="4" stroke-linecap="round"><path d="M6 40H70M60 31L71 40 60 49"/><path d="M6 84H48M38 75L49 84 38 93"/><path d="M6 196H64M54 187L65 196 54 205"/></g><rect x="322" y="222" width="44" height="36" rx="3" fill="var(--dk)"/>`+A.wire('M344 222V168H391')+A.py(412,250,100)
 +A.m(1,60,120)+A.m(2,186,70)+A.m(3,244,70)+A.m(4,182,214)}},
{id:'solar',lead:'The only one of the eight that doesn’t spin a generator. Its cells turn sunlight straight into electricity.[[gen]]',st:['Sunlight reaches the panel. Some 96% of the solar capacity added in the US in 2025 tilts to follow the sun.[[solrpt]]','Inside each cell, light knocks electrons loose, and the treated surface draws them to one side.[[pv]]','They flow out as direct current.[[pv]]','An inverter turns that into the alternating current the grid uses.[[pv]]'],
 d:()=>A.bg()+`<circle cx="66" cy="58" r="32" fill="#ffc83d"/><g stroke="#ffc83d" stroke-width="6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a} 66 58)" d="M66 14V6"/>`).join('')}</g>`
 +[70,170].map(x=>`<path d="M${x+34} 172V232" stroke="var(--st)" stroke-width="8"/><path d="M${x-14} 204L${x+58} 138 ${x+88} 138 ${x+16} 204Z" fill="var(--wa)" stroke="var(--dk)" stroke-width="4"/><path d="M${x+10} 182L${x+40} 182M${x+34} 160L${x+64} 160M${x+1} 204L${x+73} 138" stroke="var(--pl)" stroke-width="2"/>`).join('')
 +`<g class="fl" style="stroke:#ffc83d"><path d="M96 84L124 134"/><path d="M106 70L206 136"/></g>`
 +`<path d="M246 142L286 26M246 158L286 128" stroke="var(--dk)" stroke-width="2"/><rect x="286" y="22" width="178" height="108" fill="var(--dk)"/><path d="M294 30H456V40H294Z" fill="var(--st)"/><rect x="294" y="44" width="162" height="28" fill="var(--wa)"/><rect x="294" y="76" width="162" height="34" fill="var(--st)"/><rect x="294" y="114" width="162" height="8" fill="var(--pl)"/>`
 +`<g fill="var(--hot)">${[322,362,402,440].map((x,i)=>`<circle cx="${x}" cy="${i%2?92:98}" r="6"/><path d="M${x-2} ${i%2?84:90}V58H${x-6}L${x} 49 ${x+6} 58H${x+2}V${i%2?84:90}Z"/>`).join('')}</g>`
 +A.fl('M104 226V262H316V232','hot')+`<path d="M204 226V262" stroke="var(--dk)" stroke-width="11"/><path class="fl" d="M204 226V262" style="stroke:var(--hot)"/><rect x="292" y="178" width="52" height="54" rx="4" fill="var(--pl)" stroke="var(--dk)" stroke-width="4"/><path d="M302 206q8-20 16 0t16 0" fill="none" stroke="var(--hot)" stroke-width="4"/>`
 +A.wire('M344 192H372V160H391')+A.py(412,230,88)+A.m(1,136,92)+A.m(2,300,92)+A.m(3,204,284)+A.m(4,318,162)}];

// environment: g CO2e/kWh over a lifetime, gallons used per MWh, deaths per TWh
const ENV={gas:[490,'205',2.8],coal:[820,'687',24.6],nuclear:[12,'672',.03],hydro:[24,'4,491',1.3],biomass:[230,'553',4.6],geothermal:[38,'15 to 270',null],wind:[11,'0',.04],solar:[48,'1',.02]};
const FUEL={gas:30,coal:25.8,nuclear:6.6,biomass:39.9};
const ET={
gas:{l:'Cleaner to burn than coal,[[gasenv]] though it now gives off slightly more carbon dioxide in total because the US uses so much more of it.[[gen25,co2]]',p:[['Air','Burning it releases less of nearly every air pollutant than coal or oil does.[[gasenv]]'],['Climate','Methane is a stronger greenhouse gas than carbon dioxide, and it leaks from wells, tanks, pipelines and processing plants.[[gasenv]]'],['Water and land','Fracking takes large amounts of water and brings up large amounts of wastewater. Well sites and pipelines also need land cleared.[[gasenv]]']]},
coal:{l:'The highest of the eight for both lifetime emissions[[ipcc]] and deaths.[[owid]]',p:[['Air','Releases fine particles, sulfur dioxide, nitrogen oxides and mercury. Scrubbers and filters catch part of it.[[coalenv]]'],['Waste','US plants produced nearly 130 million tons of coal ash in 2014, the latest figure EPA gives. It holds mercury, cadmium and arsenic, and large spills have fouled rivers.[[ash]]'],['Water and land','Surface mines strip away the soil and rock above the coal, and acidic water can drain from abandoned underground mines.[[coalenv]]']]},
nuclear:{l:'Close to the lowest lifetime emissions[[ipcc]] and the smallest footprint of the eight.[[land]] The hard part is the waste.',p:[['Waste','About 89,000 metric tons of spent fuel and related waste sat at more than 100 US sites in 2021.[[spent]] The country still has no permanent place to put it.[[nucenv]]'],['Accidents','An uncontrolled reaction could contaminate air and water over a wide area, though EIA calls the US risk small.[[nucenv]] The death rate shown includes Chernobyl and Fukushima.[[owid]]'],['Water','Uses about as much cooling water as coal.[[water]]']]},
hydro:{l:'No fuel to burn, but a dam remakes the river it sits on.[[hydroenv]]',p:[['River life','Dams block fish such as salmon from spawning grounds and change a river’s silt, chemistry and temperature.[[hydroenv]] Below Glen Canyon Dam, summer water that once topped 86°F now stays near 45 to 54°F when the reservoir is full.[[glen]]'],['Water loss','The water figure is evaporation from reservoirs. It is high partly because the study counts all of it against power.[[water]]'],['Safety','Nearly all of the death rate comes from one event, the Banqiao dam failure in China. Without it the rate is about 0.04.[[owid]]']]},
biomass:{l:'Renewable, but not smoke-free. How green it is depends on what gets burned and what grows back.',p:[['Air','Wood smoke contains carbon monoxide and fine particles.[[bioenv]] Forest residue gives off much less sulfur dioxide and nitrogen oxide than coal.[[biochp]]'],['Climate','The emissions figure is for crops grown as fuel.[[ipcc]] For forest wood, a Massachusetts study found it takes about 20 years of regrowth to come out ahead of coal and more than 90 to beat gas.[[mano]]'],['Land','The land figure is for waste wood. Dedicated energy crops need about 450 times as much, more than any other source.[[land]]']]},
geothermal:{l:'Emissions far below fossil fuel plants,[[geoenv]] with its effects mostly underground.',p:[['Air','Reservoirs hold hydrogen sulfide, which plants remove with scrubbers, and some carbon dioxide gets out.[[geoenv]] Binary plants run as a closed system with no air emissions.[[geoplant]]'],['Ground','Drawing out steam sets off small earthquakes at The Geysers in California, the largest about magnitude 4.5.[[quake]] CBO calls the risk manageable but not trivial.[[cbo]]'],['Water','Use varies widely by design, from about 15 gallons per MWh for flash plants to 270 for binary ones.[[water]]']]},
wind:{l:'The lowest lifetime emissions here[[ipcc]] and no cooling water.[[windenv]]',p:[['Wildlife','Turbines kill roughly 234,000 US birds a year by federal estimates that are now dated. Cats kill about 2.5 billion.[[birds]] Bats are at risk too.[[windenv]]'],['Land','Turbines spread over a wide area, but pads and roads take up only about 1% of it.[[land]]'],['Materials','Most blades can’t be recycled as they are made today,[[windenv]] and landfill is still the cheapest way to get rid of them.[[windend]]']]},
solar:{l:'Low in emissions[[ipcc]] and nearly waterless to run.[[water]] Its biggest effect is on the ground it covers.',p:[['Land','Uses more land per unit of power than any source here except dedicated energy crops.[[land]] Some US sites graze sheep or grow habitat for pollinators under the panels.[[agri]]'],['Manufacturing','Panels need metal and glass that take a lot of energy to make,[[solenv]] so their emissions depend partly on the power grid that feeds the factories.[[pvlca]]'],['Wildlife','Clearing land can harm the habitat of native plants and animals. In dry places, washing panels can draw down groundwater.[[solenv]]']]}};
const CT={
gas:{t:'2 years',l:'Cheap and quick to build,[[laz]] so the bill rides on the price of fuel.',p:[['What drives the cost','Fuel is about 70% of running cost.[[laz,price,heat]] The average price power plants paid rose from $2.76 to $3.85 per million Btu between 2024 and 2025.[[price]]'],['The catch now','Large turbines are backed up. On average, one ordered today would not run until 2031, and prices rose about 50% in six months.[[turb]]'],['Its role','Combined-cycle plants run steadily, more than half the time. Simpler gas turbines start quickly and cover the peaks.[[ccgt]]']]},
coal:{t:'5 to 5½ years',l:'Existing plants cost far less to keep running than a new one would cost to build.[[laz]]',p:[['What drives the cost','Coal is cheaper per unit of heat than gas,[[price]] yet existing coal plants cost more to run, about $51 per MWh against $42.[[laz]]'],['Why plants close','Cheap gas cut into coal plants’ hours and income, and those with the highest running costs are the most likely to retire.[[coalret]]'],['The catch now','Only 2.6 GW retired in 2025, the least since 2010, partly because of federal orders to keep plants open.[[coal25]]']]},
nuclear:{t:'7 years',l:'Very expensive to build, then cheap and steady to run for 60 to 80 years.[[laz]]',p:[['What drives the cost','Construction is at least 60% of the lifetime cost of a new plant. Interest typically adds around 30% to the building cost, and more when work drags on.[[wna]]'],['The cautionary tale','Georgia’s two new Vogtle reactors cost $36.8 billion against an estimate of about $14 billion, and finished seven years late in 2024.[[vogtle]]'],['Why keep old ones','An existing reactor runs for about $31 per MWh,[[laz]] a fraction of the cost of replacing it.']]},
hydro:{t:'About 4 years',l:'No fuel bill, so existing dams are cheap to run, at about $16 per MWh.[[opex]]',p:[['What drives the cost','Construction, which varies from site to site. The price here is for the cheapest one available.[[aeo]]'],['Risks','Income follows the weather. In late 2024, EIA expected drought to cut the year’s output to 13% below the ten-year average, the lowest since 2001.[[drought]]'],['Extra value','Plants with reservoirs can hold water back and release it as power is needed.[[hydro]]']]},
biomass:{t:'About 5 years',l:'Costs more than most sources, and works best where the fuel is somebody’s waste.',p:[['What drives the cost','Hauling fuel. Doubling a plant’s size raises the average haul by about 41%, and biomass boilers top out near 50 MW.[[biochp]]'],['Where it works','Paper-making liquor supplied 27% of US biomass and waste power in 2016, and landfill gas nearly 16%.[[bioeia]] For many mills, scraps cost less than nothing because they would otherwise pay to dump them.[[biores]]'],['How sure this is','The $3 fuel price is our assumption, close to an older EPA average for forest residue.[[biores]] Free waste would take about $40 off each MWh.']]},
geothermal:{t:'3 years',l:'Mostly an upfront bet on drilling, then steady output.',p:[['What drives the cost','Drilling is roughly 30% to 60% of the cost of setting up a plant.[[cbo]]'],['Risks','Nobody is sure how much drilling a site will need until they start, and a reservoir can lose heat over time.[[cbo]]'],['Outlook','One analysis found that oil and gas techniques could cut the cost of next-generation plants by as much as 80%. Projects that start construction through 2033 still get full federal tax credits.[[cbo]]']]},
wind:{t:'1½ years',l:'Nearly all the cost is up front. Once it is built, the fuel is free.',p:[['What drives the cost','The turbine itself was about $1,000 of the roughly $1,700 per kW that projects cost in 2023.[[windrpt]] The site matters as much: output runs from 30% to 55% of full power.[[laz]]'],['Risks','Wholesale prices can fall below zero when it is windy and demand is low. That happened in more than 25% of hours in parts of Kansas and western Oklahoma.[[neg]]'],['Outlook','Federal tax credits now reach only projects that began construction by July 4, 2026 or start running by the end of 2027.[[tax]]']]},
solar:{t:'1 to 1½ years',l:'The cheapest of the eight per unit of power by this estimate, and the quickest to build.[[laz]]',p:[['What drives the cost','Almost all of it is construction, which averaged $1.69 per watt for projects finished in 2025.[[solrpt]]'],['Risks','Solar farms all produce at once, so each unit earns less as solar grows. In 2025 it earned 82% of the average price. Batteries could roughly double its value[[solrpt]] but aren’t in the cost here.'],['Outlook','Federal tax credits now reach only projects that began construction by July 4, 2026 or start running by the end of 2027.[[tax]]']]}};
const eco=S.map(s=>{const b=mid(s.k)*crf(s.y)/(s.f*8.76),f=FUEL[s.id]||0;return{id:s.id,n:s.n,b,f,u:s.r-f,t:b+s.r}});
const dl=p=>cite(`<dl>${p.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`);
const tri=a=>`<div class="tri">${a.map(([b,n,t])=>`<div><b>${cite(b)}</b><span class="n">${n}</span><small class="sm">${t}</small></div>`).join('')}</div>`;
const envArt=id=>{const m=820,e=ENV[id],q=LU[id][0]*SF/1e6;return`<h4>Lifetime emissions, grams of CO₂ equivalent per kWh${cite('[[ipcc]]')}</h4><div class="cmp">${S.map(s=>[s,ENV[s.id][0]]).sort((a,b)=>b[1]-a[1]).map(([s,x])=>`<div class="${s.id===id?'on':''}"><span>${s.n}</span><span class="b"><i class="c1" style="width:${x/m*100}%"></i></span><span class="v">${x}</span></div>`).join('')}</div>`
 +tri([['Water used[[water]]',e[1],'gallons per MWh'],['Land used[[land]]',q<10?q.toFixed(1):Math.round(q),'sq ft for each MWh a year'],['Deaths'+(e[2]===null?'':'[[owid]]'),e[2]??'No figure',e[2]===null?'too little data to compare':'per TWh, accidents and air pollution']])};
const ecoArt=id=>{const m=Math.max(...eco.map(e=>e.t)),o=S[ix(id)];return`<h4>Cost of power from a new plant, dollars per MWh${cite('[[laz,aeo,price,heat,opex]]')}</h4><div class="key"><span><i class="c1"></i>Building it</span><span><i class="c2"></i>Fuel</span><span><i class="c3"></i>Upkeep</span></div><div class="cmp">${[...eco].sort((a,b)=>b.t-a.t).map(e=>`<div class="${e.id===id?'on':''}"><span>${e.n}</span><span class="b" title="Building $${Math.round(e.b)}, fuel $${Math.round(e.f)}, upkeep $${Math.round(e.u)}">${[e.b,e.f,e.u].map((x,i)=>x?`<i class="c${i+1}" style="width:${x/m*100}%"></i>`:'').join('')}</span><span class="v">$${Math.round(e.t)}</span></div>`).join('')}</div>`
 +tri([['Time to build'+(/hydro|bio/.test(id)?'[[aeo]]':'[[laz]]'),CT[id].t,'construction only'],['Working life'+(/hydro|bio/.test(id)?'':'[[laz]]'),id==='nuclear'?'60 to 80 years':o.y+' years','assumed here'],['Average output'+(/gas|coal/.test(id)?'[[cff]]':'[[cfn]]'),Math.round(o.f*100)+'%','of full power over a year']])};
// how to improve: [title, stage, [label,value,bar], [label,value,bar], text] for efficiency, cost and cleanliness
const IM={
gas:{l:'Newer plants get much more from the same gas. The harder part is the carbon.',i:[
['Swap old units for new ones','In use',['Average gas plant','44%',44],['New combined-cycle plant','55%',55],'This is the share of the gas’s energy that becomes power.[[heat,aeo]] Older and simpler units pull the average down.'],
['Spend less on fuel','In use',['Fuel per MWh, average plant','$30',30],['Fuel per MWh, new plant','$24',24],'The same upgrade cuts fuel by a fifth at the 2025 gas price of $3.85 per million Btu.[[price,heat,aeo]] That saving has to pay for the new plant.'],
['Capture the carbon, plug the leaks','Early',['CO₂ from the stack today','100%',100],['With capture','5 to 10%',7.5],'Capture roughly doubles the cost of building a gas plant.[[ccs]] Leaks are easier: about 40% of the oil and gas industry’s methane could be stopped at no net cost, because the saved gas can be sold.[[leak]]']]},
coal:{l:'Tune-ups help a little. The larger gains come from capturing the carbon or reusing the site.',i:[
['Tune up old plants','In use',['Average heat used per kWh','10,647 Btu',10647],['After a typical 4% gain','10,221 Btu',10221],'EIA found room to burn between 2% and 5.3% less coal for the same power. The best plants have almost nothing left to gain.[[tune,heat]]'],
['Reuse the site when it closes','Studied',['New nuclear plant, fresh site','100%',100],['On an old coal site','65 to 85%',75],'This makes the replacement cheaper, not the coal. Reusing the land, grid link and equipment could cut construction cost by 15% to 35%, and nearly 400 sites are candidates.[[c2n]]'],
['Capture the carbon, reuse the ash','Early',['CO₂ from the stack today','100%',100],['With capture','5 to 10%',7.5],'Capture adds about 65% to the cost of building a modern coal plant.[[ccs]] Ash is further along: 72% was reused in 2024, up from 69% the year before.[[ashuse]]']]},
nuclear:{l:'The quickest gain is more power from reactors that already run. The biggest is building the same design again.',i:[
['Turn up existing reactors','In use',['Added from 2008 to 2025','2.7 GW',2.7],['Federal goal by 2029','5 GW',5],'Upgrades called uprates let a reactor make more power. Ohio’s Perry plant plans a 16% boost.[[uprate]] The federal goal also counts restarting closed reactors.[[uprise]]'],
['Build the same design again','Planned',['Vogtle, per kW','$11,000',11000],['Next one like it, per kW','$8,300',8300],'Vogtle was the first of its kind in the US. The Energy Department expects the next to cost about a quarter less, before interest.[[lift]] That is an estimate, and nobody has tested it yet.'],
['Recycle used fuel','In research',['Energy used in the reactor','Under 10%',10],['Energy still in used fuel','Over 90%',90],'Recycling could put more of that energy to work and shrink the waste that has to be stored for the long term.[[pnnl]]']]},
hydro:{l:'Few big new dams are likely, so most ideas get more out of the ones already standing.',i:[
['Fit modern turbines','In use',['US hydro in the 2015 study','78 GW',78],['With upgrades','83 GW',83],'Upgrading old plants could add about 5 GW.[[doehydro]] New turbines at Wanapum Dam in Washington make nearly 5% more power than the old ones.[[fish]]'],
['Add power to dams without it','In use',['US hydro in 2025','241 TWh',241],['Plus existing dams','272 TWh',272],'Many US dams make no power at all. Adding turbines to them could supply about 31 TWh a year[[doehydro,gen25]] with no new dam to pay for.'],
['Protect fish and river temperature','In use',['Fish killed, older turbines','5 to 15% or more',15],['Energy Department goal','2%',2],'New turbine designs aim to let far more fish through alive.[[fish]] For cold water, Shasta Dam in California can draw from different depths, so it controls the temperature downstream for salmon while still making power.[[shasta]]']]},
biomass:{l:'It works best when the heat gets used and the fuel is waste.',i:[
['Use the heat as well','In use',['Heat and power made separately','50 to 55%',52.5],['Made together','65 to 80%',72.5],'A plant beside a mill or a campus can sell its leftover heat instead of throwing it away. These figures are for all fuels, not only biomass.[[chp]]'],
['Burn waste, not bought fuel','In use',['Running cost, bought fuel','$76',76],['Running cost, free waste','$36',36],'Dollars per MWh, using our $3 fuel price.[[aeo,biores]] Some mills save even more, because they would otherwise pay to dump the scraps.[[biores]]'],
['Capture carbon to go below zero','Studied',['Biomass in the fuel mix studied','49%',49],['Needed to go below zero','36%',36],'Plants take in carbon as they grow, so capturing it at the smokestack can remove more than the plant emits. A study of burning biomass with coal put the power at about $147 per MWh.[[beccs]]']]},
geothermal:{l:'Drilling is most of the challenge, and it is improving quickly.',i:[
['Drill faster','In use',['Drilling time in 2022','100%',100],['Drilling time in 2025','25%',25],'Fervo, a developer using oil and gas methods, says it cut drilling time by about 75% in three years. Its Utah plant began selling power in September 2026.[[fervo]]'],
['Bring down the building cost','Early',['Fervo now, per kW','$7,000',7000],['Its long-term target','$3,000',3000],'These are the company’s own figures.[[fervo]] The Energy Department’s goal is $45 per MWh by 2035, a 90% cut for this kind of plant.[[shot]]'],
['Keep the fluid in a closed loop','In use',['Flash plant: lets some gas out','Low',null],['Binary plant: sealed','None',null],'Flash plants release a little carbon dioxide and hydrogen sulfide.[[geoenv]] Binary plants pass the heat to a second fluid and send the water back down, so nothing reaches the air.[[geoplant]] The catch is that they can use more water.[[water]]']]},
wind:{l:'Bigger machines did most of the work so far. The next steps are renewing old sites and protecting wildlife.',i:[
['Refit old turbines','In use',['Output before','100%',100],['Output after','119 to 128%',123.5],'Known as repowering: new blades and equipment on an existing site. This is what one Iowa utility expected from up to 706 turbines.[[repow]]'],
['Go bigger','In use',['Average new turbine, 1999','0.7 MW',.7],['Average new turbine, 2023','3.4 MW',3.4],'One big machine replaces several small ones. Turbine prices per kW fell by more than half between 2008 and 2020 as sizes grew, but rose after that.[[windrpt]]'],
['Pause for bats, paint for birds','Being tested',['Bat deaths, normal running','100%',100],['Stopped in light winds','38%',38],'Waiting for slightly stronger wind before starting cut bat deaths by 62% on average.[[bats]] Smarter timing protects as many bats and loses 41% to 56% less power.[[smart]] One black blade cut bird deaths by over 70% in a small Norwegian trial.[[paint]]']]},
solar:{l:'Better cells and batteries matter most now that panels themselves are cheap.',i:[
['Stack two kinds of cell','Early',['Best panels on sale','Nearly 25%',25],['Lab record, stacked cell','34.85%',34.85],'A layer of perovskite on top of silicon catches light the silicon wastes.[[pv,tandem]] Lab cells are small and always beat full panels, so expect less on a roof or in a field.'],
['Add batteries','In use',['Solar’s value now','1×',1],['With batteries','About 2×',2],'This raises what the power is worth, since it can be sold after dark. The batteries cost extra. Building solar farms already costs 72% less than in 2010.[[solrpt]]'],
['Recycle panels, share the land','In use',['Glass, by weight','75%',75],['Everything else','25%',25],'The glass and the aluminum frame are the easy parts to recycle. The plastic layers make panels hard to take apart.[[pvrec]] Farms can also graze sheep or grow pollinator plants under the panels.[[agri]]']]}};
const impArt=id=>`<p>${cite(IM[id].l)}</p><div class="ideas">${IM[id].i.map(([h,s,a,b,t],k)=>{const m=Math.max(a[2],b[2]);return`<div class="idea"><div class="g"><span>${['More efficient','Cheaper','Cleaner'][k]}</span><span>${s}</span></div><h4>${h}</h4><div class="ab">${[a,b].map((x,j)=>`<div class="${j?'to':''}"><span>${x[0]}<b>${x[1]}</b></span>${x[2]===null?'':`<i style="width:${x[2]/m*100}%"></i>`}</div>`).join('')}</div><p>${cite(t)}</p></div>`}).join('')}</div>`;
// by the numbers: typical size in MW (EIA), efficiency, what it means, number of US plants
const NM={
gas:[627,'44%','of the energy in the gas becomes power. New plants reach about 55%.[[heat,aeo]]',2074],
coal:[650,'32%','of the energy in the coal becomes power.[[heat]]',213],
nuclear:[2156,'33%','of the reactor’s heat becomes power.[[heat]]',56],
hydro:[100,'Over 90%','of the falling water’s energy becomes power, at a modern turbine’s best.[[doehydro]]',1433],
biomass:[50,'26%','of the energy in the fuel becomes power.[[aeo]]'],
geothermal:[50,'About 10%','of the heat brought up becomes power. The water is far cooler than a furnace, but the heat is free.[[geoeff]]'],
wind:[200,'About 50%','of the energy in the wind is caught. Physics caps it at 59%.[[windcss]]'],
solar:[150,'Nearly 25%','of the sunlight becomes power in the best panels on sale.[[pv]]']};
const usd=x=>x>=995?`$${(x/1000).toFixed(x<9950?1:0)} billion`:`$${Math.round(x/10)*10} million`,usr=(a,b)=>{const x=usd(a),y=usd(b);if(x===y)return x;const u=y.split(' ')[1];return x.endsWith(u)?`${x.split(' ')[0]} to ${y}`:`${x} to ${y}`};
const numArt=id=>{const s=S[ix(id)],[mw,ef,et]=NM[id],lz=/hydro|bio/.test(id)?'[[aeo]]':'[[laz,aeo]]',gwh=mw*s.f*8.76,hm=gwh/10.791*1000;
 return`<div class="hero"><div><b>Cost to build one typical plant</b><span class="n">${usr(mw*s.k[0]/1000,mw*s.k[1]/1000)}</span><span>${cite(`for ${mw.toLocaleString('en-US')} MW, before tax credits and grid connection.${lz}`)}</span></div><div><b>Efficiency</b><span class="n">${ef}</span><span>${cite(et)}</span></div><div><b>Homes one plant can supply</b><span class="n">${hm>=1e6?(hm/1e6).toFixed(1)+' million':(Math.round(hm/1000)*1000).toLocaleString('en-US')}</span><span>${cite('over a year, at average US home use.[[aeo,home]]')}</span></div></div>`};
const numGrid=id=>{const s=S[ix(id)],o=/hydro|bio/.test(id),np=NM[id][3],l=o?'[[aeo]]':'[[laz]]';return tri([
['Share of US power[[gen25]]',(s.g/T*100).toFixed(1)+'%','in 2025'],
['Power made[[gen25]]',Math.round(s.g).toLocaleString('en-US'),'TWh in 2025'],
['All US plants[[cap]]',s.c<10?s.c.toFixed(1):Math.round(s.c),'GW at full power'],
...(np?[['Number of plants[[plants]]',np.toLocaleString('en-US'),'in the US in 2025']]:[]),
['Average output'+(/gas|coal/.test(id)?'[[cff]]':'[[cfn]]'),Math.round(s.f*100)+'%','of full power over a year'],
['Cost to build'+l,s.k[0]===s.k[1]?'$'+s.k[0].toLocaleString('en-US'):s.k.map(k=>'$'+k.toLocaleString('en-US')).join(' to '),'per kW'],
['Cost to run'+(id==='hydro'?'[[opex]]':id==='biomass'?'[[aeo]]':'[[laz]]'),'$'+Math.round(s.r),'per MWh'],
['Time to build'+l,CT[id].t,'construction only'],
['Working life'+(o?'':'[[laz]]'),id==='nuclear'?'60 to 80 years':s.y+' years','assumed here']])};
$('car').innerHTML=PL.map((p,k)=>`<article id="g-${p.id}" aria-label="${k+1} of ${PL.length}"><div class="p" data-p="how"><svg class="art" viewBox="0 0 480 320" role="img" aria-label="Diagram of a ${p.id} plant, explained in the numbered steps">${p.d()}</svg><div><h3>${S[ix(p.id)].n}</h3><p>${cite(p.lead)}</p><ol>${p.st.map((t,j)=>`<li><b>${j+1}</b><span>${cite(t)}</span></li>`).join('')}</ol></div></div><div class="p" data-p="env"><div>${envArt(p.id)}</div><div><h3>${S[ix(p.id)].n}</h3><p>${cite(ET[p.id].l)}</p>${dl(ET[p.id].p)}</div></div><div class="p" data-p="eco"><div>${ecoArt(p.id)}</div><div><h3>${S[ix(p.id)].n}</h3><p>${cite(CT[p.id].l)}</p>${dl(CT[p.id].p)}</div></div><div class="p" data-p="imp"><div class="wide"><h3>${S[ix(p.id)].n}</h3>${impArt(p.id)}</div></div><div class="p" data-p="num"><h3 class="wide" style="margin:0">${S[ix(p.id)].n}</h3><div>${numArt(p.id)}</div><div class="ng">${numGrid(p.id)}</div></div></article>`).join('');
$('tabs').innerHTML=PL.map((p,k)=>`<button data-k="${k}" id="t-${p.id}">${S[ix(p.id)].n}</button>`).join('');
const GP={how:'Seven of the eight spin a generator. Solar is the exception. Drawings are simplified and not to scale.',env:'How each source compares. Emissions cover a plant’s whole life, from mining and construction to closing. Water covers running it only.',eco:'What a new plant’s power has to sell for to cover its costs, before tax credits, batteries and grid connection.',imp:'Ideas that could make each source more efficient, cheaper or cleaner, and how far along each one is.',num:'The key figures for each source. Efficiency means something different for each one, so compare it with care: wasted sunlight costs nothing, but wasted gas has to be paid for.'};
let view='how';const show=k=>{view=k;$('gp').textContent=GP[k];for(const b of $('view').children)b.setAttribute('aria-pressed',b.dataset.v===k);for(const e of $('car').querySelectorAll('.p'))e.hidden=e.dataset.p!==k};
$('view').onclick=e=>{const b=e.target.closest('button');if(b){show(b.dataset.v);save()}};show(view);
let pg=0,goal=-1;const car=$('car'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const mark=k=>{pg=k;[...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-current',i===k));$('prev').disabled=!k;$('next').disabled=k===PL.length-1;
 const b=$('tabs').children[k],t=$('tabs');t.scrollLeft=b.offsetLeft-t.offsetLeft-t.clientWidth/2+b.clientWidth/2};
const go=k=>{k=Math.max(0,Math.min(PL.length-1,k));goal=k;mark(k);car.scrollTo({left:k*car.clientWidth,behavior:calm.matches?'auto':'smooth'})};
car.addEventListener('scroll',()=>{if(!car.clientWidth)return;const k=Math.round(car.scrollLeft/car.clientWidth);if(goal>=0){if(Math.abs(car.scrollLeft-goal*car.clientWidth)<2)goal=-1}else if(k!==pg)mark(k)});
for(const t of['pointerdown','wheel','touchstart'])car.addEventListener(t,()=>{goal=-1},{passive:true});
$('prev').onclick=()=>go(pg-1);$('next').onclick=()=>go(pg+1);
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.k)};
car.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(pg+d)}});
let cw=0;const cro=new ResizeObserver(()=>{if(car.clientWidth!==cw){cw=car.clientWidth;car.scrollTo({left:pg*cw,behavior:'instant'})}});cro.observe(car);mark(0);

// table and fill rows are built once so focus survives updates
$('tb').innerHTML=S.map((s,i)=>`<tr><td>${s.n}</td><td data-l="Share"><span class="st"><button id="d-${s.id}" data-i="${i}" data-d="-1" aria-label="One point less ${s.n.toLowerCase()}">−</button><span id="q-${s.id}"></span><button id="u-${s.id}" data-i="${i}" data-d="1" aria-label="One point more ${s.n.toLowerCase()}">+</button></span></td><td data-l="In 2025">${B[i].toFixed(1)}%</td><td data-l="Plants, GW" id="w-${s.id}"></td><td data-l="Average output">${Math.round(s.f*100)}%</td><td data-l="To run, per MWh">$${Math.round(s.r)}</td><td data-l="To build, per kW">${s.k[0]===s.k[1]?'$'+s.k[0].toLocaleString('en-US'):s.k.map(k=>'$'+k.toLocaleString('en-US')).join(' to ')}</td></tr>`).join('');
$('tb').onclick=e=>{const b=e.target.closest('button');if(b)step(+b.dataset.i,+b.dataset.d)};
$('fill').innerHTML=S.map((s,i)=>`<button id="f-${s.id}" data-i="${i}"><span>${s.n}</span><span class="bar"><i></i></span><span class="v"></span><small></small></button>`).join('');
let amt=1;$('fill').onclick=e=>{const b=e.target.closest('button');if(b){push();const i=+b.dataset.i;set(i,v[i]+amt)}};

const srcOf=t=>t==='Build batteries'?'[[laz,pjm]]':/^Connect/.test(t)?'[[hook]]':/^Close (gas|coal|wind|solar)/.test(t)?'[[rff]]':/^Close nuc/.test(t)?'[[nrc]]':/^Build (hydro|bio)/.test(t)?'[[aeo]]':/^Build/.test(t)?'[[laz]]':'';
function draw(){
 const t=total(v),gap=100-t,short=gap>=.05,over=gap<=-.05,m=model(v),chg=v.some((x,i)=>Math.abs(x-B[i])>.001);
 radar();
 $('s1').textContent=(short||over?t.toFixed(1):'100')+'%';
 $('m1').style.width=Math.min(100,t*.8)+'%';
 $('s1b').textContent=short?`Short by ${num(gap*T/100)} TWh a year. The country needs another ${pts(gap)}.`:over?`${num(-gap*T/100)} TWh a year more than the US generated in 2025.`:'4,425 TWh a year, all the power the US generated in 2025.';
 $('s2').textContent=money(m.mid);$('s2b').textContent=chg?(range([m.lo,m.hi])||'To close plants'):'Nothing built or closed yet';
 const dr=m.run-BASE.run;$('s3').textContent=money(m.run);
 $('s3b').textContent=!chg?'Fuel, staff and upkeep in 2025':(Math.abs(dr)<.05?'Same as 2025':`${money(Math.abs(dr))} ${dr<0?'less':'more'} than 2025`)+(m.pay>.05?`, plus ${money(m.pay)} a year to repay construction`:'');
 // fill
 const pmt=short?gap:1;amt=pmt;
 $('fh').textContent=short?`Fill the ${gap.toFixed(1)}-point gap`:'What one more point costs';
 $('fp').textContent=short?'Added infrastructure cost if one source makes up the whole gap. Choose one to apply it.':'One point is 44 TWh a year, 1% of US power. Batteries aren’t counted here. Choose a source to add a point.';
 const m0=model(v,firm&&short),F=S.map((s,i)=>{const a=[...v];a[i]+=pmt;const n=model(a,firm&&short);return{ok:a[i]<=MAX,c:n.mid-m0.mid,b:n.bw-m0.bw,w:Math.max(0,a[i]-Math.max(v[i],B[i]))*T/100/(s.f*8.76)}}),mx=Math.max(...F.filter(f=>f.ok).map(f=>f.c),.1);
 S.forEach((s,i)=>{const b=$('f-'+s.id),f=F[i];b.disabled=!f.ok;b.querySelector('i').style.width=f.ok?Math.max(0,f.c/mx*100)+'%':'0';b.querySelector('.v').textContent=f.ok?money(f.c):'';
  b.querySelector('small').textContent=!f.ok?`Would pass the chart’s ${MAX}% limit`:f.w<.05?'Keeps existing plants open':`${num(f.w)} GW of new plants${f.b>.5?`, ${num(f.b)} GW of batteries`:''}${LIM[s.id]&&v[i]+pmt>LP(s.id)?'. Past the rough US limit':''}`});
 // land
 const q=landAll(v),q0=landAll(B),dq=q-q0;
 $('s4').textContent=sq(q)+' sq ft';$('s4b').textContent=`${num(q/SQMI)} square miles, ${like(q)}. `+(Math.abs(dq)<5e5?'':`${sq(dq)} sq ft ${dq<0?'less':'more'} than 2025.`);
 $('lp').textContent=`${sq(q)} square feet in all${space?', including open space between turbines and wells':', counting mines, wells and reservoirs as well as the plants themselves'}. The black line on each bar is 2025.`;
 const lm=Math.max(...S.map((s,i)=>Math.max(land(i,v[i]),land(i,B[i]))));
 S.forEach((s,i)=>{const e=$('l-'+s.id);e.querySelector('i').style.width=land(i,v[i])/lm*100+'%';e.querySelector('u').style.left=land(i,B[i])/lm*100+'%';e.querySelector('.v').textContent=sqs(land(i,v[i]))});
 // limits
 const tw=k=>v[ix(k)]*T/100,ex=k=>tw(k)-S[ix(k)].g,yr=x=>x>=1e4?'10,000+':num(Math.round(x));
 const gy=2973/Math.max(.1,34.52+ex('gas')*.00742),cy=250000/Math.max(1,594+ex('coal')*.57),ub=44.5*tw('nuclear')/785.3,uy=ub>.01?1227/ub:0;
 const cap=k=>({h:`${(tw(k)/LIM[k]*100).toFixed(0)}% of the limit`,b:tw(k)/LIM[k]}),pc=x=>x<1?x.toFixed(1):x.toFixed(0);
 $('lims').innerHTML=[
 ['Geothermal',cap('geothermal'),`Conventional plants need naturally hot, wet rock near tectonic plate boundaries or volcanic hotspots, which in the US mostly means the West.[[geofut]] Known and likely undiscovered sites total about 39 GW,[[geoconv]] or ${LP('geothermal').toFixed(0)}% of US power. “Enhanced” wells work in hot rock without natural water flow. USGS puts the Great Basin alone at 135 GW, which would lift the ceiling to about ${(EGS/T*100).toFixed(0)}%, but calls that estimate provisional because the method is not yet widely used.[[egs]]`],
 ['Hydro',cap('hydro'),`Needs a river with enough flow and drop. Undeveloped streams outside protected land could add about 347 TWh a year and existing dams without generators 31 TWh,[[doehydro]] for a ceiling near ${LP('hydro').toFixed(0)}% of US power. That is what is technically possible, not what would be approved or affordable.`],
 ['Biomass',cap('biomass'),`Limited by what can be cut or collected each year. About 350 million dry tons a year beyond current use are within reach in the near term,[[btr]] enough for roughly ${LP('biomass').toFixed(0)}% of US power if none went to fuel or materials. Growing crops just to burn takes about 450 times the land of using waste.[[land]]`],
 ['Nuclear',{h:uy?`${yr(uy)} years of US uranium`:'No fuel needed'},`That is how long US reserves, last fully estimated in 2008,[[ures]] would last at this mix if reactors used nothing else. They don’t: only 7% of the uranium bought in 2025 was American, and most came from Canada, Kazakhstan and Australia.[[umar]] Known world resources are about 7.9 million metric tons, enough to meet high demand to 2050 and beyond.[[redbook]]`],
 ['Gas',{h:`${yr(gy)} years of US gas`},`Based on 2,973 trillion cubic feet that could be recovered with today’s technology, and counting every use of gas, not just power. Only about 445 trillion of that is proven.[[gasleft,burn]]`],
 ['Coal',{h:`${yr(cy)} years of US coal`},`Based on 250 billion tons that could be recovered. Mines already open hold only about 12 billion tons, around 20 years at the 2022 rate, so the longer figure means opening new mines.[[coalleft,burn]]`],
 ['Wind',{h:`${pc(tw('wind')/30575*100)}% of US potential`},`Suitable land could yield about 30,600 TWh a year,[[nrel]] seven times all US power. The resource isn’t the limit. Output that comes and goes, and the power lines to move it, matter more.`],
 ['Solar',{h:`${pc(tw('solar')/181964*100)}% of US potential`},`Suitable land could yield about 182,000 TWh a year,[[nrel]] 41 times all US power. The resource isn’t the limit. Nights, winter and storage matter more.`]
 ].map(([n,x,t])=>`<div><b>${n}</b><span class="n">${x.h}</span>${x.b!=null?`<div class="meter"><i style="width:${Math.min(100,x.b*100)}%"></i></div>`:''}<p>${cite(t)}</p></div>`).join('');
 gloss($('lims'));gloss($('s1b'));if(tg&&!tg.isConnected)untip();
 const past=Object.keys(LIM).filter(k=>tw(k)>LIM[k]+.5);
 $('warn').textContent=past.length?past.map(k=>k==='geothermal'?(tw(k)>EGS?'Geothermal is past even the provisional estimate for enhanced wells.':'Geothermal is past its conventional limit. This would depend on enhanced wells that are barely in use yet.'):`${S[ix(k)].n} is past what US ${k==='hydro'?'rivers':'supplies'} could likely provide.`).join(' '):'';
 // bill
 const dn=S.filter((s,i)=>B[i]-v[i]>=.05).map(s=>`${pts(B[ix(s.id)]-v[ix(s.id)])} from ${s.n.toLowerCase()}`),up=S.filter((s,i)=>v[i]-B[i]>=.05).map(s=>`${pts(v[ix(s.id)]-B[ix(s.id)])} to ${s.n.toLowerCase()}`);
 $('say').textContent=!dn.length&&!up.length?'Change the mix and each cost appears here.':[dn.length?`You took ${list(dn)}.`:'',up.length?`You gave ${list(up)}.`:''].join(' ').trim();
 const dc=(m.co-BASE.co);
 $('bill').innerHTML=m.L.sort((a,b)=>mid(b.c)-mid(a.c)).map(l=>`<div><span>${l.t}${cite(srcOf(l.t))}</span><span class="v">${l.x&&!l.c[0]?'No figure':money(mid(l.c))}</span><small>${num(l.w)} GW${l.q?`, ${l.q>0?'uses':'frees'} ${sq(l.q)} sq ft`:''}</small><small>${range(l.c)}</small></div>`).join('')+
 `<div class="t"><span class="n">Total</span><span class="n v">${money(m.mid)}</span><small>One-time cost</small><small>${range([m.lo,m.hi])}</small></div>
 <div><span>Carbon dioxide from coal and gas${cite('[[co2]]')}</span><span class="v">${num(m.co)} million tons</span><small>Metric tons a year</small><small>${Math.abs(dc)<.5?'Same as 2025':`${num(Math.abs(dc))} million ${dc<0?'less':'more'} than 2025`}</small></div>`;
 S.forEach((s,i)=>{$('q-'+s.id).textContent=v[i].toFixed(1)+'%';const w=v[i]>=B[i]?s.c+(v[i]-B[i])*T/100/(s.f*8.76):s.c*v[i]/B[i];$('w-'+s.id).textContent=num(w);$('d-'+s.id).disabled=v[i]<=0;$('u-'+s.id).disabled=v[i]>=MAX});
 $('undo').disabled=!hist.length;$('reset').disabled=!chg;
 save()}
// glossary: [pattern, name, plain definition]; the first letter matches either case
const GL=[
['TWh','Terawatt-hour (TWh)','A billion kilowatt-hours. Enough for roughly 93,000 average US homes for a year.'],
['MWh','Megawatt-hour (MWh)','1,000 kilowatt-hours. An average US home uses this much in a little over a month.'],
['kWh','Kilowatt-hour (kWh)','The unit on a home power bill: 1,000 watts used for one hour.'],
['GW','Gigawatt (GW)','A billion watts. Measures how much power plants can make at one moment. One large reactor is about 1 GW.'],
['MW','Megawatt (MW)','A million watts, or a thousandth of a gigawatt. Used for the size of a single plant.'],
['kW','Kilowatt (kW)','1,000 watts, a measure of size. Building costs are given for each kilowatt a plant can make at full power.'],
['Btu','British thermal unit (Btu)','A unit of heat: what it takes to warm one pound of water by 1°F. Fuel is priced per million Btu.'],
['CO₂ equivalent','CO₂ equivalent','Counts every greenhouse gas together, as the amount of carbon dioxide that would warm the planet as much.'],
['perovskites?','Perovskite','A family of crystals that turn light into electricity. They absorb different colors of light than silicon, so the two work well stacked together.'],
['silicon','Silicon','The material nearly all of today’s solar cells are made from. It is refined from sand or quartz.'],
['combined[- ]cycle','Combined cycle','A gas plant with two stages. Burning gas spins one turbine, then the leftover heat makes steam to spin another.'],
['turbines?','Turbine','A wheel of blades that spins when steam, gas, water or wind pushes on it.'],
['generators?','Generator','A machine that turns spinning motion into electricity by moving magnets past coils of wire.'],
['inverter','Inverter','A device that changes direct current from panels or batteries into the alternating current the grid uses.'],
['direct current','Direct current (DC)','Electricity that flows one way only, as from a battery or a solar panel.'],
['alternating current','Alternating current (AC)','Electricity that switches direction many times a second. US outlets and power lines use it.'],
['transformer','Transformer','A device that raises or lowers voltage. Higher voltage loses less power over long distances.'],
['rotor','Rotor','The part of a wind turbine that turns: the blades and the hub that holds them.'],
['penstock','Penstock','The large pipe or tunnel that carries water from the reservoir down to the turbine.'],
['cooling towers?','Cooling tower','A tall structure that releases a plant’s leftover heat into the air, mostly by letting some water evaporate.'],
['scrubbers','Scrubber','Equipment that removes polluting gases from a plant’s exhaust before it is released.'],
['fine particles','Fine particles','Bits of soot and dust small enough to breathe deep into the lungs. Also called PM2.5.'],
['sulfur dioxide','Sulfur dioxide','A gas from burning fuel that contains sulfur. It irritates the lungs and causes acid rain.'],
['nitrogen oxides?','Nitrogen oxides','Gases formed when fuel burns hot. They help form smog and acid rain.'],
['hydrogen sulfide','Hydrogen sulfide','A toxic gas that smells of rotten eggs. It occurs naturally underground.'],
['methane','Methane','The main ingredient of natural gas. It traps far more heat than carbon dioxide while it is in the air.'],
['greenhouse gas','Greenhouse gas','A gas that traps heat in the atmosphere, such as carbon dioxide or methane.'],
['fracking','Fracking','Pumping water, sand and chemicals underground at high pressure to crack rock and release oil or gas.'],
['coal ash','Coal ash','What is left after coal burns. Some of it can replace cement in concrete.'],
['capture(?= (?:roughly|adds))|capturing','Carbon capture','Separating carbon dioxide from a plant’s exhaust so it can be stored underground or used.'],
['uprates','Uprate','A change to equipment or limits that lets an existing reactor run at higher power. US regulators must approve each one.'],
['(?:spent|used) fuel','Used fuel','Uranium fuel that has been through a reactor and no longer runs it well. It stays radioactive for a very long time. Also called spent fuel.'],
['uranium','Uranium','A heavy metal whose atoms can be split to release heat. It is the fuel for nuclear reactors.'],
['reactors?','Reactor','The part of a nuclear plant where atoms are split under control to make heat.'],
['repowering','Repowering','Replacing the main parts of an old wind farm, such as blades and gearboxes, and keeping the site and often the towers.'],
['flash plants','Flash plant','A geothermal plant that lets very hot water turn to steam as its pressure drops, then uses that steam directly.'],
['binary (?:plants|ones)','Binary plant','A geothermal plant that passes its heat to a second liquid with a lower boiling point. That liquid’s vapor spins the turbine.'],
['flashes','Flash','To turn suddenly to steam when the pressure drops.'],
['tectonic plate','Tectonic plate','One of the giant slabs of rock that make up the Earth’s surface. Heat comes closer to the surface where they meet.'],
['enhanced','Enhanced geothermal','Making a geothermal reservoir where there isn’t one, by cracking hot rock and pumping water through it.'],
['landfill gas','Landfill gas','Gas given off by rotting trash, about half of it methane. It can be collected and burned for power.'],
['paper-making liquor','Paper-making liquor','A dark liquid left over from turning wood into pulp. Paper mills burn it for heat and power. Also called black liquor.'],
['dry tons?','Dry ton','A ton of plant material weighed without its water.'],
['energy crops','Energy crops','Plants grown to be burned or made into fuel, such as switchgrass or fast-growing trees.'],
['tax credits','Tax credit','Money taken off a company’s federal tax bill for building or running certain kinds of plants.'],
['grid connection|grid hookup','Grid connection','The equipment and upgrades needed to link a new plant to the power lines.'],
['wholesale prices','Wholesale price','What utilities pay power plants for electricity, before delivery and other costs are added.'],
['capacity factors?|average output','Average output','How much a plant makes over a year, compared with running flat out the whole time. Also called capacity factor.'],
['net generation','Net generation','The power a plant sends out, after subtracting what it uses to run itself.'],
['net summer capacity','Net summer capacity','The most a plant can send out on a hot summer day, when many plants make slightly less.'],
['utility-scale','Utility-scale','Large plants that feed the grid, at least 1 megawatt, as opposed to panels on a roof.'],
['medians?','Median','The middle value: half the results are higher and half are lower.']
].map(([p,n,d])=>[/^[a-z](?!W)/.test(p)?p.split('|').map(q=>`[${q[0].toUpperCase()}${q[0]}]${q.slice(1)}`).join('|'):p,n,d]);
const GX=new RegExp('(?<![\\w-])(?:'+GL.map(g=>`(${g[0]})`).join('|')+')(?!\\w)','g');
// marks the first use of each term inside el
function gloss(el){const seen=new Set(),w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];
 while(w.nextNode())if(!w.currentNode.parentElement.closest('a,button,label,svg,.n,.gl,.ab,.key,.cmp,h2,h3,.idea h4'))ns.push(w.currentNode);
 for(const t of ns){const s=t.data,f=document.createDocumentFragment();let at=0;
  for(const m of s.matchAll(GX)){const k=m.slice(1).findIndex(x=>x!==undefined);if(seen.has(k))continue;seen.add(k);
   const g=document.createElement('span');g.className='gl';g.tabIndex=0;g.setAttribute('role','button');g.dataset.k=k;g.textContent=m[0];f.append(s.slice(at,m.index),g);at=m.index+m[0].length}
  if(at){f.append(s.slice(at));t.replaceWith(f)}}}
for(const e of document.querySelectorAll('#car .p,.notes>div,.stack thead'))gloss(e);
const tip=$('tip');let tg=null,tt=0;
function place(){if(!tg)return;const b=tg.getClientRects()[0];if(!b||b.bottom<0||b.top>innerHeight||b.right<0||b.left>innerWidth)return untip();
 const w=tip.offsetWidth,q=tip.offsetHeight,x=Math.max(12,Math.min(document.documentElement.clientWidth-w-12,b.left+b.width/2-w/2)),y=b.top-q-8;
 tip.style.transform=`translate(${Math.round(x)}px,${Math.round(y<8?b.bottom+8:y)}px)`}
function untip(){clearTimeout(tt);if(tg)tg.removeAttribute('aria-describedby');tg=null;tip.hidden=true}
function showTip(e){clearTimeout(tt);if(tg===e)return;untip();tg=e;const g=GL[e.dataset.k],b=document.createElement('b');b.textContent=g[1];tip.replaceChildren(b,g[2]);tip.hidden=false;e.setAttribute('aria-describedby','tip');place()}
const gOf=e=>e.target.closest?.('.gl'),later=()=>{clearTimeout(tt);tt=setTimeout(untip,150)};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=gOf(e);if(g)showTip(g);else if(tip.contains(e.target))clearTimeout(tt);else if(tg&&document.activeElement!==tg)later()});
document.addEventListener('focusin',e=>{const g=gOf(e);if(g)showTip(g);else untip()});
document.addEventListener('click',e=>{const g=gOf(e);if(g)showTip(g);else if(!tip.contains(e.target))untip()});
document.addEventListener('focusout',e=>{if(gOf(e))later()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')untip();else if((e.key==='Enter'||e.key===' ')&&gOf(e)){e.preventDefault();showTip(gOf(e))}});
addEventListener('scroll',place,{capture:true,passive:true});addEventListener('resize',place);
let booted=false;
function save(){if(booted)try{localStorage.setItem('powermix1',JSON.stringify({v,firm,space,view}))}catch{}}
function start(d){booted=true;let s=d&&d.v?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('powermix1'))}catch{}
 if(s&&Array.isArray(s.v)&&s.v.length===S.length&&s.v.every(x=>Number.isFinite(x)&&x>=0&&x<=MAX)){v=s.v;firm=s.firm!==false;space=!!s.space;$('gap').checked=space;if(GP[s.view])show(s.view);$('firm').checked=firm}
 draw();size()}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({v,firm,space,view}));
draw();const ro=new ResizeObserver(size);ro.observe($('chart'));
hot?.ready?hot.ready(start):start(hot?.data);
