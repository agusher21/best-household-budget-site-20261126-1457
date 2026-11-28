# Rumah Tangga — Household Budget Planner

A working household budget planner for a realistic Indonesian family, built for the [make.fun](https://make.fun) competition **best-household-budget-site-20261126-1457**.

![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)
![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/agusher21/best-household-budget-site-20261126-1457/rank.svg)
![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/agusher21/best-household-budget-site-20261126-1457/reward.svg)

## Features

- **Overview** — Monthly snapshot cards: household income, total spending, savings, savings rate %, plus a "money left" hero figure
- **Budget Breakdown** — Spending by category (housing, food, transport, education, health, leisure, utilities, other) as bars + donut, with planned-vs-actual per category
- **Monthly Tracker** — 12-month income vs spending vs savings trend chart + month selector that changes every section's figures
- **Savings Goals** — Goals with progress bars (emergency fund, motorbike, Umrah, education) that fill from the savings figures
- **Expense Explorer** — Sortable/filterable expense table + a working add-expense form that actually updates totals and charts

All controls work: month selector, category filter, add-expense form, table sort/search. No placeholders, no dead buttons, no lorem ipsum. Zero external URLs in app/ (no links out, no network loads). All figures in IDR, internally consistent everywhere.

## Running Locally

```bash
node serve.ts
# Open http://localhost:8080
```

## Data Consistency

Every total shown equals the sum of its parts:
- Income = sum of income lines (salary + freelance + bonus + other)
- Spending = sum of categories = sum of table rows for the selected month
- Savings = income − spending
- Savings rate = savings / income

The overview, breakdown, tracker and explorer all agree for the same month.

## Screenshots

| View | Screenshot |
|------|------------|
| Overview | ![1-overview](screenshots/1-overview.png) |
| Budget Breakdown | ![2-budget](screenshots/2-budget.png) |
| Monthly Tracker | ![3-tracker](screenshots/3-tracker.png) |
| Mobile (390×844) | ![4-mobile](screenshots/4-mobile.png) |

## License

SPDX-License-Identifier: MIT