# Which reactor licenses run out next?

A clock of all 94 operating U.S. nuclear reactor licenses: when each one ends, who has applied to renew, who plans to, and who hasn't said. Current as of December 24, 2026.

**Answer:** 14 licenses end by 2035. Owners have applied to renew six and told regulators they plan to renew another six. For the last two, Calvert Cliffs 1 and FitzPatrick, no plan names them yet.

**[Open the interactive page](https://claude.ai/artifact/GA5jBkq9UUjzZCkjjHGw6g)**

## What's here

| File | What it does |
|---|---|
| `data/licenses.csv` | Every reactor: state, capacity, date its license ends, renewal status, planned filing window and where the date came from |
| `build.js` | Copies the data into `licenses.js` |
| `licenses.js` | Counts licenses by year, adds renewals and works out filing deadlines |
| `index.html` | The interactive page. Open it in a browser |
| `tests/licenses.test.js` | Checks the data and every result quoted on the page |

## Run the tests

```bash
node tests/licenses.test.js
```

## Notes and limits

- A license is permission to run, not a promise. Owners can close a reactor early.
- An owner who applies at least five years early keeps the old license in force until regulators decide (10 CFR 2.109). Regulators can make exceptions.
- Each renewal adds 20 years.
- 90 of the 94 dates come from the Nuclear Regulatory Commission. The other four come from the Nuclear Energy Institute. Of the 90, 83 match the institute's list exactly, five differ by a day, and Waterford 3 and Clinton differ by more. The federal date is used.
- Four planned filings from Constellation don't name a reactor, so they aren't assigned to any.
- Capacity is the summer rating in the Nuclear Energy Institute's list (2021 values).

## Sources

- Nuclear Regulatory Commission, Status of Subsequent License Renewal Applications (updated December 22, 2026) and Status of Initial License Renewal Applications
- Nuclear Energy Institute, U.S. Nuclear Plant License Information
- Federal Register, April 19 and 20, 2021, exemptions for Nine Mile Point 1 and Ginna

The topic grew out of a Duke course on energy systems modeling (ENV 716) that Sean Pesin took in fall 2025. Sean and Claude built this together afterward, with a new question and newer public data. No course assignment is included.
