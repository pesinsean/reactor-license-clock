// When each U.S. reactor's license ends, and where its renewal stands. As of December 24, 2026.
(function (root) {
  // DATA START
  // [reactor, state, MW, date the license ends, renewal status, month the planned filing window opens]
  const FLEET = [
    ["Nine Mile Point 1","NY",642,"2029-08-22","applied",""],
    ["Ginna","NY",614,"2029-09-18","applied",""],
    ["Quad Cities 1","IL",1009,"2032-12-14","planned","2027-01"],
    ["Quad Cities 2","IL",1009,"2032-12-14","planned","2027-01"],
    ["Prairie Island 1","MN",593,"2033-08-09","applied",""],
    ["Cooper","NE",801,"2034-01-18","applied",""],
    ["Arkansas Nuclear One 1","AR",902,"2034-05-20","planned","2029-10"],
    ["Calvert Cliffs 1","MD",918,"2034-07-31","none",""],
    ["FitzPatrick","NY",883,"2034-10-17","none",""],
    ["Cook 1","MI",1152,"2034-10-25","planned","2027-01"],
    ["Prairie Island 2","MN",593,"2034-10-29","applied",""],
    ["Brunswick 2","NC",1002,"2034-12-27","applied",""],
    ["Millstone 2","CT",910,"2035-07-31","planned","2028-10"],
    ["Beaver Valley 1","PA",923,"2036-01-29","planned","2028-07"],
    ["Watts Bar 1","TN",1270,"2036-02-07","planned","2026-10"],
    ["Calvert Cliffs 2","MD",932,"2036-08-13","none",""],
    ["Salem 1","NJ",1170,"2036-08-13","planned","2028-10"],
    ["Brunswick 1","NC",1002,"2036-09-08","applied",""],
    ["Davis-Besse","OH",925,"2037-04-22","planned","2029-07"],
    ["Farley 1","AL",888,"2037-06-25","planned","2027-04"],
    ["Cook 2","MI",1133,"2037-12-23","planned","2027-01"],
    ["Arkansas Nuclear One 2","AR",942,"2038-07-17","planned","2033-10"],
    ["Salem 2","NJ",1170,"2040-04-18","planned","2028-10"],
    ["Sequoyah 1","TN",1220,"2040-09-17","planned","2029-10"],
    ["Farley 2","AL",888,"2041-03-31","planned","2027-04"],
    ["McGuire 1","NC",1220,"2041-06-12","none",""],
    ["Sequoyah 2","TN",1220,"2041-09-15","planned","2029-10"],
    ["LaSalle 1","IL",1170,"2042-04-17","none",""],
    ["Susquehanna 1","PA",1266,"2042-07-17","none",""],
    ["McGuire 2","NC",1220,"2043-03-03","none",""],
    ["Catawba 1","SC",1205,"2043-12-05","none",""],
    ["Catawba 2","SC",1205,"2043-12-05","none",""],
    ["LaSalle 2","IL",1170,"2043-12-16","none",""],
    ["Columbia","WA",1200,"2043-12-20","none",""],
    ["Susquehanna 2","PA",1266,"2044-03-23","none",""],
    ["Callaway","MO",1236,"2044-10-18","planned","2028-10"],
    ["Limerick 1","PA",1138,"2044-10-26","none",""],
    ["Byron 1","IL",1225,"2044-10-31","none",""],
    ["Grand Gulf 1","MS",1440,"2044-11-01","none",""],
    ["Diablo Canyon 1","CA",1159,"2044-11-02","none",""],
    ["Waterford 3","LA",1200,"2044-12-18","none",""],
    ["Wolf Creek 1","KS",1296,"2045-03-11","planned","2030-01"],
    ["Fermi 2","MI",1217,"2045-03-20","none",""],
    ["Palo Verde 1","AZ",1403,"2045-06-01","planned","2027-10"],
    ["Diablo Canyon 2","CA",1164,"2045-08-26","none",""],
    ["River Bend 1","LA",1036,"2045-08-29","none",""],
    ["Millstone 3","CT",1350,"2045-11-25","planned","2028-10"],
    ["Hope Creek 1","NJ",1291,"2046-04-11","planned","2028-10"],
    ["Palo Verde 2","AZ",1403,"2046-04-24","planned","2027-10"],
    ["Braidwood 1","IL",1225,"2046-10-17","none",""],
    ["Harris 1","NC",951,"2046-10-24","none",""],
    ["Nine Mile Point 2","NY",1259,"2046-10-31","none",""],
    ["Byron 2","IL",1225,"2046-11-06","none",""],
    ["Perry 1","OH",1312,"2046-11-07","planned","2027-07"],
    ["Vogtle 1","GA",1215,"2047-01-16","none",""],
    ["Clinton","IL",1138,"2047-04-17","none",""],
    ["Beaver Valley 2","PA",923,"2047-05-27","planned","2028-07"],
    ["South Texas 1","TX",1354,"2047-08-20","none",""],
    ["Palo Verde 3","AZ",1403,"2047-11-25","planned","2027-10"],
    ["Braidwood 2","IL",1225,"2047-12-18","none",""],
    ["South Texas 2","TX",1354,"2048-12-15","none",""],
    ["Vogtle 2","GA",1215,"2049-02-09","none",""],
    ["Limerick 2","PA",1138,"2049-06-22","none",""],
    ["Dresden 2","IL",1009,"2049-12-22","approved",""],
    ["Comanche Peak 1","TX",1215,"2050-02-08","none",""],
    ["Seabrook 1","NH",1242,"2050-03-15","none",""],
    ["Robinson 2","SC",769,"2050-07-31","approved",""],
    ["Monticello","MN",685,"2050-09-08","approved",""],
    ["Point Beach 1","WI",643,"2050-10-05","approved",""],
    ["Dresden 3","IL",1009,"2051-01-12","approved",""],
    ["Surry 1","VA",848,"2052-05-25","approved",""],
    ["Turkey Point 3","FL",877,"2052-07-19","approved",""],
    ["Surry 2","VA",848,"2053-01-29","approved",""],
    ["Comanche Peak 2","TX",1215,"2053-02-02","none",""],
    ["Oconee 1","SC",887,"2053-02-06","approved",""],
    ["Point Beach 2","WI",643,"2053-03-08","approved",""],
    ["Turkey Point 4","FL",760,"2053-04-10","approved",""],
    ["Peach Bottom 2","PA",1499,"2053-08-08","approved",""],
    ["Oconee 2","SC",887,"2053-10-06","approved",""],
    ["Browns Ferry 1","AL",1281,"2053-12-20","approved",""],
    ["Browns Ferry 2","AL",1281,"2054-06-28","approved",""],
    ["Peach Bottom 3","PA",1377,"2054-07-02","approved",""],
    ["Oconee 3","SC",893,"2054-07-19","approved",""],
    ["Hatch 1","GA",924,"2054-08-06","approved",""],
    ["Watts Bar 2","TN",1270,"2055-10-21","none",""],
    ["St. Lucie 1","FL",1080,"2056-03-01","approved",""],
    ["Browns Ferry 3","AL",1292,"2056-07-02","approved",""],
    ["North Anna 1","VA",980,"2058-04-01","approved",""],
    ["Hatch 2","GA",924,"2058-06-13","approved",""],
    ["North Anna 2","VA",980,"2060-08-21","approved",""],
    ["Vogtle 3","GA",1114,"2062-08-03","none",""],
    ["Summer","SC",1030,"2062-08-06","approved",""],
    ["St. Lucie 2","FL",1080,"2063-04-06","approved",""],
    ["Vogtle 4","GA",1114,"2063-07-28","none",""]];  // DATA END
  // approved: licensed for 80 years. applied: application under review. planned: owner has told regulators it will apply. none: no named plan
  const STATUS = { approved: 'Approved for 80 years', applied: 'Application under review', planned: 'Plans to apply', none: 'No named plan yet' };
  const TOTAL = FLEET.reduce((s, r) => s + r[2], 0);
  const shift = (d, years) => (+d.slice(0, 4) + years) + d.slice(4);
  // `renew` lists the groups assumed to get 20 more years, such as ['applied', 'planned']
  const ends = (r, renew = []) => renew.includes(r[4]) ? shift(r[3], 20) : r[3];
  const over = (year, renew) => FLEET.filter(r => +ends(r, renew).slice(0, 4) <= year); // licenses that end by the close of `year`
  const left = (year, renew) => TOTAL - over(year, renew).reduce((s, r) => s + r[2], 0);
  // File at least five years early and the old license stays in force until regulators decide
  const fileBy = r => shift(r[3], -5);
  // Reactors that still have to file, earliest five-year mark first. late: the planned window opens after that mark
  const next = () => FLEET.filter(r => r[4] === 'planned' || r[4] === 'none').map(r => ({ name: r[0], state: r[1], ends: r[3], by: fileBy(r), plan: r[5], late: !!r[5] && r[5] + '-01' > fileBy(r) })).sort((a, b) => a.by < b.by ? -1 : a.by > b.by ? 1 : 0);
  const count = s => FLEET.filter(r => r[4] === s).length;

  const api = { FLEET, STATUS, TOTAL, ends, over, left, fileBy, next, count };
  if (typeof module !== 'undefined') module.exports = api; else root.Licenses = api;
})(this);
