// When each U.S. reactor's license ends, and where its renewal stands. As of December 24, 2026.
(function (root) {
  // DATA START
  // [reactor, state, MW, date the license ends, renewal status, month the planned filing window opens]
  const FLEET = [
    ["Nine Mile Point 1","NY",630,"2029-08-22","applied",""],
    ["Ginna","NY",582,"2029-09-18","applied",""],
    ["Quad Cities 1","IL",908,"2032-12-14","planned","2027-01"],
    ["Quad Cities 2","IL",911,"2032-12-14","planned","2027-01"],
    ["Prairie Island 1","MN",521,"2033-08-09","applied",""],
    ["Cooper","NE",770,"2034-01-18","applied",""],
    ["Arkansas Nuclear One 1","AR",833,"2034-05-20","planned","2029-10"],
    ["Calvert Cliffs 1","MD",872,"2034-07-31","none",""],
    ["FitzPatrick","NY",848,"2034-10-17","none",""],
    ["Cook 1","MI",1009,"2034-10-25","planned","2027-01"],
    ["Prairie Island 2","MN",519,"2034-10-29","applied",""],
    ["Brunswick 2","NC",932,"2034-12-27","applied",""],
    ["Millstone 2","CT",853,"2035-07-31","planned","2028-10"],
    ["Watts Bar 1","TN",1123,"2035-11-09","planned","2026-10"],
    ["Beaver Valley 1","PA",907,"2036-01-29","planned","2028-07"],
    ["Calvert Cliffs 2","MD",854,"2036-08-13","none",""],
    ["Salem 1","NJ",1146,"2036-08-13","planned","2028-10"],
    ["Brunswick 1","NC",938,"2036-09-08","applied",""],
    ["Davis-Besse","OH",894,"2037-04-22","planned","2029-07"],
    ["Farley 1","AL",874,"2037-06-25","planned","2027-04"],
    ["Cook 2","MI",1168,"2037-12-23","planned","2027-01"],
    ["Arkansas Nuclear One 2","AR",985,"2038-07-17","planned","2033-10"],
    ["Salem 2","NJ",1139,"2040-04-18","planned","2028-10"],
    ["Sequoyah 1","TN",1152,"2040-09-17","planned","2029-10"],
    ["Farley 2","AL",896,"2041-03-31","planned","2027-04"],
    ["McGuire 1","NC",1158,"2041-06-12","none",""],
    ["Sequoyah 2","TN",1126,"2041-09-15","planned","2029-10"],
    ["LaSalle 1","IL",1131,"2042-04-17","none",""],
    ["Susquehanna 1","PA",1247,"2042-07-17","none",""],
    ["McGuire 2","NC",1158,"2043-03-03","none",""],
    ["Catawba 1","SC",1160,"2043-12-05","none",""],
    ["Catawba 2","SC",1150,"2043-12-05","none",""],
    ["LaSalle 2","IL",1134,"2043-12-16","none",""],
    ["Columbia","WA",1151,"2043-12-20","none",""],
    ["Susquehanna 2","PA",1247,"2044-03-23","none",""],
    ["Callaway","MO",1247,"2044-10-18","planned","2028-10"],
    ["Waterford 3","LA",1165,"2044-10-19","none",""],
    ["Limerick 1","PA",1120,"2044-10-26","none",""],
    ["Byron 1","IL",1164,"2044-10-31","none",""],
    ["Diablo Canyon 1","CA",1122,"2044-11-02","none",""],
    ["Grand Gulf 1","MS",1401,"2044-11-02","none",""],
    ["Wolf Creek 1","KS",1225,"2045-03-11","planned","2030-01"],
    ["Fermi 2","MI",1141,"2045-03-21","none",""],
    ["Palo Verde 1","AZ",1311,"2045-06-01","planned","2027-10"],
    ["Diablo Canyon 2","CA",1118,"2045-08-26","none",""],
    ["River Bend 1","LA",968,"2045-08-30","none",""],
    ["Millstone 3","CT",1220,"2045-11-25","planned","2028-10"],
    ["Hope Creek 1","NJ",1172,"2046-04-11","planned","2028-10"],
    ["Palo Verde 2","AZ",1314,"2046-04-24","planned","2027-10"],
    ["Braidwood 1","IL",1183,"2046-10-17","none",""],
    ["Harris 1","NC",964,"2046-10-24","none",""],
    ["Nine Mile Point 2","NY",1144,"2046-10-31","none",""],
    ["Byron 2","IL",1136,"2046-11-06","none",""],
    ["Perry 1","OH",1240,"2046-11-07","planned","2027-07"],
    ["Vogtle 1","GA",1150,"2047-01-16","none",""],
    ["Clinton","IL",1065,"2047-04-17","none",""],
    ["Beaver Valley 2","PA",901,"2047-05-27","planned","2028-07"],
    ["South Texas 1","TX",1300,"2047-08-21","none",""],
    ["Palo Verde 3","AZ",1312,"2047-11-25","planned","2027-10"],
    ["Braidwood 2","IL",1154,"2047-12-18","none",""],
    ["South Texas 2","TX",1280,"2048-12-16","none",""],
    ["Vogtle 2","GA",1152,"2049-02-09","none",""],
    ["Limerick 2","PA",1122,"2049-06-22","none",""],
    ["Dresden 2","IL",902,"2049-12-22","approved",""],
    ["Comanche Peak 1","TX",1205,"2050-02-08","none",""],
    ["Seabrook 1","NH",1248,"2050-03-15","none",""],
    ["Robinson 2","SC",759,"2050-07-31","approved",""],
    ["Monticello","MN",617,"2050-09-08","approved",""],
    ["Point Beach 1","WI",596,"2050-10-05","approved",""],
    ["Dresden 3","IL",895,"2051-01-12","approved",""],
    ["Surry 1","VA",838,"2052-05-25","approved",""],
    ["Turkey Point 3","FL",837,"2052-07-19","approved",""],
    ["Surry 2","VA",838,"2053-01-29","approved",""],
    ["Comanche Peak 2","TX",1195,"2053-02-02","none",""],
    ["Oconee 1","SC",847,"2053-02-06","approved",""],
    ["Point Beach 2","WI",601,"2053-03-08","approved",""],
    ["Turkey Point 4","FL",861,"2053-04-10","approved",""],
    ["Peach Bottom 2","PA",1265,"2053-08-08","approved",""],
    ["Oconee 2","SC",848,"2053-10-06","approved",""],
    ["Browns Ferry 1","AL",1256,"2053-12-20","approved",""],
    ["Browns Ferry 2","AL",1259,"2054-06-28","approved",""],
    ["Peach Bottom 3","PA",1285,"2054-07-02","approved",""],
    ["Oconee 3","SC",859,"2054-07-19","approved",""],
    ["Hatch 1","GA",876,"2054-08-06","approved",""],
    ["Watts Bar 2","TN",1122,"2055-10-22","none",""],
    ["St. Lucie 1","FL",981,"2056-03-01","approved",""],
    ["Browns Ferry 3","AL",1260,"2056-07-02","approved",""],
    ["North Anna 1","VA",948,"2058-04-01","approved",""],
    ["Hatch 2","GA",883,"2058-06-13","approved",""],
    ["North Anna 2","VA",944,"2060-08-21","approved",""],
    ["Vogtle 3","GA",1133,"2062-08-03","none",""],
    ["Summer","SC",971,"2062-08-06","approved",""],
    ["St. Lucie 2","FL",987,"2063-04-06","approved",""],
    ["Vogtle 4","GA",1133,"2063-07-28","none",""]];  // DATA END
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
