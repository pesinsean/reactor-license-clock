# Which reactor licenses run out next?

[![Test](https://github.com/pesinsean/reactor-license-clock/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/reactor-license-clock/actions/workflows/test.yml)

A clock of all 94 operating U.S. nuclear reactor licenses: when each one ends, who has applied to renew, who plans to, and who hasn't said. Current as of December 24, 2026.

**Answer:** 13 licenses end by 2035. Owners have applied to renew six and told regulators they plan to renew another five. For the last two, Calvert Cliffs 1 and FitzPatrick, no plan names them yet.

**[Open the interactive page](https://pesinsean.github.io/reactor-license-clock/)**

[![The reactor license page: 81 of 94 licenses are still good after 2035, with a chart of licensed capacity falling over time](docs/screenshot.png)](https://pesinsean.github.io/reactor-license-clock/)

## Background

The topic grew out of a Duke course on energy systems modeling (ENV 716) that I took in fall 2025. This is a solo project with a new question and newer data, done after the class and published in December 2026. There's no original paper to link, and no course assignment is included.

## What's here

| File | What it does |
|---|---|
| `data/licenses.csv` | Every reactor: state, capacity, date its license ends, renewal status, planned filing window and which federal record the date came from |
| `build.js` | Copies the data into `licenses.js` |
| `licenses.js` | Counts licenses by year, adds renewals and works out filing deadlines |
| `index.html` | The interactive page. Open it in a browser |
| `tests/licenses.test.js` | Checks the data and every result quoted on the page |

## Run the tests

```bash
node tests/licenses.test.js
```

The tests need Node.js (CI uses version 22) and no packages.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Method

1. List every operating reactor and the date its license ends, from federal records.
2. Add 20 years where regulators have approved a renewal their page doesn't show yet.
3. Mark who has applied to renew, who has told regulators they plan to, and who hasn't said.
4. Count licenses and capacity by the year they end.

## Check against published numbers

EIA counts 94 operating reactors, the same as here, with 98,441 MW of net summer capacity. The capacities here add up to 101,784 MW, 3.4% more. That's the direction I'd expect, because this uses the size stamped on the generator and EIA's figure is what plants can send out in summer.

## Notes and limits

- A license is permission to run, not a promise. Owners can close a reactor early.
- An owner who applies at least five years early keeps the old license in force until regulators decide (10 CFR 2.109). Regulators can make exceptions.
- Each renewal adds 20 years.
- Every date comes from the Nuclear Regulatory Commission. 69 are on its page for that reactor. For 24 more, that page still shows the date before a renewal it has approved, so the 20 years are added. Watts Bar 1 uses a December 2024 license amendment that moved its end from November 9, 2035 to February 7, 2036.
- Four planned filings from Constellation don't name a reactor, so they aren't assigned to any.
- Capacity is the size stamped on each generator (nameplate), from EPA. What a plant sends to the grid is a little less. Vogtle 4 opened after EPA's 2023 data, so it uses the size of its twin, Vogtle 3.

## Correction

The first version, posted December 24, 2026, said 14 licenses end by 2035. It missed the Watts Bar 1 amendment. Seven other dates were off by a day to two months, and none of those changed a result.

## Sources

- Nuclear Regulatory Commission, Status of Subsequent License Renewal Applications (updated December 22, 2026) and Status of Initial License Renewal Applications
- Nuclear Regulatory Commission, reactor pages, read December 24, 2026, https://www.nrc.gov/facilities-safety/facility-finder/reactors
- Nuclear Regulatory Commission, Watts Bar 1 license amendment 171, December 23, 2024, https://www.nrc.gov/docs/ML2431/ML24312A005.pdf
- EPA eGRID2023, revision 2, https://www.epa.gov/egrid/detailed-data
- Federal Register, April 19 and 20, 2021, exemptions for Nine Mile Point 1 and Ginna
- Check on the count and capacity: EIA, Nuclear explained: U.S. nuclear industry, https://www.eia.gov/energyexplained/nuclear/us-nuclear-industry.php

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). `data/licenses.csv` is built from public Nuclear Regulatory Commission and EPA data.
