// Words and pictures of the presentation. h- pictures are SALAR Hydro, f- pictures are SALAR FieldOps.
const SECS=[['open','Opening'],['change','The change'],['tools','The tools'],['fieldops','FieldOps'],['report','One report'],['hydro','Hydro'],['gate','Gate lab'],['links','Links']];
// name, before line, after line, picture, name of the picture, note in the picture
const ROWS=[
['Reporting','A letter, a phone call, and a long wait.','A photo with its place and time, sent at once.','c-report','A real photo of damage at a canal bridge','RD 650, 10:42 am'],
['Location','“Near the old bridge.” Which bridge?','An exact spot: RD 650 on the Rohri Canal.','c-place','FieldOps map of the Rohri Canal with its RD marks',''],
['Gauges','Rows of figures. The drop is easy to miss.','The same figures as a line. The drop stands out.','c-gauge','FieldOps history of Sakrand Regulator, December 2026',''],
['Fields and water','You see one field at a time.','You see every field in the division.','c-crop','FieldOps crop map of Kalri Baghar Division',''],
['Drainage planning','Levels on many loose sheets.','One map of the land’s heights.','c-land','SALAR Hydro map of land heights','']];
// name, problem, how it works, who it helps, picture
const TOOLS={f:[
['Canal map','Canals, drains and bunds are on many sheets.','All are on one map. Each canal has its RD, the distance from its head.','Everyone in the field','f-map'],
['Barrage water','River figures come as a daily report.','The app reads the official report and shows it on each barrage.','Canal officers','f-bar'],
['Regulator gauges','A drop is easy to miss in a register.','Offices email their sheets. The app reads them and keeps the history.','Gauge staff and officers','f-hist'],
['View from space','Nobody can visit every canal each week.','Sentinel-2 takes a new picture every few days. Dates go back to 2017.','Officers and planners','f-field'],
['Water and its colour','Where should we test the water?','The satellite reads the colour: brown is mud, green is algae. It does not say if water is safe.','Water quality teams','f-waterall'],
['Laboratory results','Lab papers stay in the office.','Results arrive by email and appear on the same map.','Water quality teams','f-lab'],
['Crops and green cover','What is growing, and where?','Sentinel-2 reads plant colour. Sentinel-1 radar finds flooded rice.','Irrigation planners','f-crop'],
['Field Check','Is the satellite right?','Teams survey random fields. 145 of 150 sites were done by 31 December 2026.','Survey teams','f-check'],
['Teams and tours','Who went where?','A team joins with a code. GPS records the route and the stops.','Team leaders','f-teams2'],
['Directions','Canal sites have no street address.','The app gives the road, and names each canal as you cross it.','Drivers and teams','f-route'],
['Photos with AI notes','Photos lose their place and time.','Each photo keeps both. AI notes what it can see, like silt or weeds.','Field staff','f-field'],
['Incidents and emergencies','Bad news travels slowly.','Report theft, damage or encroachment. In an emergency, everyone is told.','Everyone on duty','f-map'],
['Office dashboard','The office asks for updates all day.','Tours, photos, incidents and progress are on one page.','Senior officers','f-dash']],
h:[
['Flood by radar','Cloud hides the ground in the rains.','Sentinel-1 radar passes through cloud and finds new water.','Flood officers','h-flood'],
['Then and now','What did this place look like?','Pick a date back to 2017 and compare Sentinel-2 pictures.','Planners','h-then'],
['Water and crops','How much land is affected?','Choose an area. The app measures its water, crops and green cover.','District officers','h-now'],
['Shape of the land','Flat land hides its slope.','Satellite radar heights, with trees and buildings removed.','Drainage engineers','h-relief'],
['Ruler and side view','Is the slope enough?','Draw a line and see the ground, checked with NASA laser heights.','Drainage engineers','h-ruler'],
['Follow the water','Where will this water go?','Put a point. The app follows it downhill, as far as the sea.','Flood officers','h-sea'],
['What blocks it','Water stands behind banks and roads.','The app marks where a canal, bund or road cuts the natural path.','Drainage engineers','h-block'],
['Low places and drains','Where should the drain go?','Draw a circle. The app finds low places and suggests a drain.','Drainage engineers','h-plan'],
['New canals','Will water flow by gravity?','Choose a canal type. The app suggests a line with its slope.','Irrigation engineers','h-drain'],
['Ground in 3D','Maps are hard to picture.','See a site as a 3D block, with trees and buildings.','Everyone','h-block3'],
['Your own scheme','Plans come as separate files.','Bring a KMZ or KML file from Google Earth and check it here.','Consultants','h-net'],
['The coast','Is the sea moving in?','Landsat pictures from 1990 to 2025 show where the shore moved.','Coastal planners','h-coast2'],
['Ask SALAR','Not everyone reads maps.','Ask in your own words about the area you selected.','Everyone','h-ask']]};
// title, line, picture, place of the circle in %
const PHONE=[['Find the canal','Type “Rohri Canal”. Its regulators appear.','f-search',50,37],['Read the gauge','9.6 feet at Sakrand, from the office sheet.','f-reg',90,74],['See the drop','2.1 feet lower in five days.','f-hist',84,49],['Look from space','Sentinel-2 shows the canal and its fields.','f-field',53,52],['Send a team','100 km by road from Kotri. The app guides them.','f-route',87,89]];
const REP=[['Water is leaking','A field worker sees seepage on the bank.'],['Take a photo','It keeps the place and the time.'],['Send it','It reaches the team and the office.'],['Go to the spot','The repair team is guided to it.'],['Keep the record','The dated record stays on the canal.']];
const OFFLINE='No signal. It is saved on the phone, and sent when the signal returns.';
// tab, big figure, title, line, picture
const HY=[['The flood','Sept 2022','Johi was under water','Sentinel-1 radar sees new water through cloud.','h-flood'],['Clear view','','The same days, in colour','Sentinel-2 shows the flood when the sky clears.','h-then'],['Today','','The same place now','The fields are back. Compare any date since 2017.','h-now'],['Area','98,000 acres','under water in Johi taluka','18 times a normal September.','h-then'],['Land','','Read the land first','Heights from satellite radar, checked with a NASA laser. About 1 metre right on the plains.','h-relief'],['Slope','1.8 m','of fall in 30 km','From Johi to the Indus. So water hardly moves.','h-ruler'],['Path','470 km','from Johi to the sea','The app follows the water downhill.','h-sea'],['Blocked','','Two canals and a road','They cut across the natural path.','h-block'],['Low place','700 acres','can fill up to 1.2 m deep','The app found this basin south-east of Johi.','h-plan'],['The drain','2.9 km','by gravity to the main drain','Sized to empty the basin in 15 days. A level survey must confirm it.','h-drain'],['Coast','35 years','of Landsat pictures','They show where the shore is wearing away.','h-coast2'],['Ask','','Just ask SALAR','It answers about the area you selected.','h-ask']];
const LINKS=[['SALAR FieldOps for iPhone','App Store','https://apps.apple.com/pk/app/salar-fieldops/id6808103540'],['SALAR FieldOps for Android','Google Play','https://play.google.com/store/apps/details?id=org.thebluesyndicate.salarfieldops'],['SALAR Hydro','Web, sign-in needed','https://sindhwat.thebluesyndicate.org/drainage/'],['All SALAR tools','The Blue Syndicate','https://thebluesyndicate.org/salar']];
