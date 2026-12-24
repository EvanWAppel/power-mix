// Figures behind the model. Every number here is cited on the page; DATA-REVIEW.md
// lists them for checking against the sources.

/** US utility-scale net generation in 2025, TWh. */
export const T = 4425.029;
/** Oil and other minor sources, TWh. Held fixed, left out of costs. */
export const FIX = 29.690;

/** Sources: [id, title, url]. Cited in text as [[id]]. @type {[string, string, string][]} */
export const REF = [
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

/**
 * @typedef {{id: string, n: string, g: number, c: number, f: number, r: number,
 *   k: number[], d: number, e: number, y: number, co: number}} Source
 */
// g: 2025 TWh, c: GW, f: capacity factor, r: $/MWh to run, k: $/kW low/high, d: $/kW to close, e: dependable share, y: life, co: t CO2/MWh
/** @type {Source[]} */
export const S = [
{id:'gas',n:'Gas',g:1811.004,c:513.4,f:.587,r:42,k:[1450,2100],d:20,e:.75,y:30,co:.435},
{id:'coal',n:'Coal',g:734.928,c:168.6,f:.488,r:51,k:[3495,7405],d:157,e:.84,y:40,co:1.048},
{id:'nuclear',n:'Nuclear',g:785.304,c:98.4,f:.911,r:31,k:[12300,17570],d:341,e:.96,y:70,co:0},
{id:'hydro',n:'Hydro',g:241.303,c:80,f:.344,r:16.4,k:[3090,3090],d:0,e:.34,y:50,co:0},
{id:'biomass',n:'Biomass',g:45.293,c:11.1,f:.566,r:75.9,k:[4571,4571],d:0,e:.75,y:30,co:0},
{id:'geothermal',n:'Geothermal',g:15.628,c:2.7,f:.659,r:19.5,k:[5135,6635],d:0,e:.9,y:25,co:0},
{id:'wind',n:'Wind',g:461.577,c:159,f:.338,r:10.9,k:[1900,2750],d:68,e:.37,y:30,co:0},
{id:'solar',n:'Solar',g:300.303,c:153.3,f:.24,r:8.2,k:[1250,1850],d:76,e:.07,y:35,co:0}];

/** Highest share a source can be dragged to, percent. */
export const MAX = 75;
/** Grid hookup, $/kW. */
export const HOOK = 194;
/** 4-hour batteries, $/kWh low/high. */
export const BAT = [270, 365];
/** Dependable share of battery capacity. */
export const BE = .57;
/** Interest rate for repaying build costs. */
export const RATE = .07;

// land: ha per TWh a year [land used, with spacing]; limits in TWh a year
/** @type {Record<string, number[]>} */
export const LU = {gas:[410,1900],coal:[1000,1000],nuclear:[7.1,7.1],hydro:[650,650],biomass:[130,130],geothermal:[45,45],wind:[130,12000],solar:[2000,2000]};
/** Square feet per hectare, and per square mile. */
export const SF = 107639, SQMI = 27878400;
/** TWh a year each limited source could reach. @type {Record<string, number>} */
export const LIM = {hydro:241.3+347+31,geothermal:39*.659*8.76,biomass:45.3+350*1.2};
/** Conventional plus enhanced geothermal, TWh a year. */
export const EGS = (39+135)*.659*8.76;
/** State total areas, square miles, smallest first. @type {[string, number][]} */
export const ST = [['Rhode Island',1545],['Delaware',2489],['Connecticut',5543],['New Jersey',8723],['Maryland',12406],['West Virginia',24230],['South Carolina',32020],['Indiana',36420],['Ohio',44826],['Illinois',57914],['Washington state',71298],['Minnesota',86936],['Colorado',104094],['Nevada',110572],['New Mexico',121590],['Montana',147040],['California',163695],['Texas',268596],['Alaska',665384]];

// environment: g CO2e/kWh over a lifetime, gallons used per MWh, deaths per TWh
/** @type {Record<string, [number, string, number|null]>} */
export const ENV = {gas:[490,'205',2.8],coal:[820,'687',24.6],nuclear:[12,'672',.03],hydro:[24,'4,491',1.3],biomass:[230,'553',4.6],geothermal:[38,'15 to 270',null],wind:[11,'0',.04],solar:[48,'1',.02]};
/** Fuel cost, $/MWh. @type {Record<string, number>} */
export const FUEL = {gas:30,coal:25.8,nuclear:6.6,biomass:39.9};
