# Max Profit Problem

## Problem Statement
Given a total number of time units `n`, determine the optimal mix of buildings
(Theatre, Pub, Commercial Park) to maximize total earnings.

Only one building can be constructed at a time. After construction, each
building earns money per unit time.

---

## Buildings

| Building | Build Time | Earnings / Unit |
|--------|-----------|----------------|
| Theatre | 5 | $1500 |
| Pub | 4 | $1000 |
| Commercial Park | 10 | $2000 |

---

## Approach
- Theatre provides the highest profit per unit time
- Greedily build as many theatres as possible
- Use remaining time for pubs if applicable
- Commercial parks are included for completeness

---

## How to Run
```bash
node index.js
