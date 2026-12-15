# FinTrack

FinTrack is a responsive personal finance app built with HTML, CSS and vanilla JavaScript. Track spending across Bank and Cash, plan a budget, and see how upcoming payments could affect your balance over the next six months.

This edition saves financial records in the browser’s **localStorage**. It runs without a backend, an account registration step or a build process.

## Try it

1. Download the repository and extract the ZIP.
2. Open `index.html` in a modern browser. For regular use, serve the folder from a consistent localhost address or an HTTPS website. Storage for files opened directly can vary by browser.
3. Choose **Explore demo** to try the dashboard with fictional Sri Lankan rupee (LKR) records. Exit the demo or reload to discard demo changes.

To start your own ledger, choose your currency in **Settings** before entering amounts. LKR is the default. Open **Accounts** to set the opening dates and balances for Bank and Cash, then add your first transaction.

## What you can do

| Area | Features |
| --- | --- |
| Daily activity | Record income and expenses, transfer funds, create categories and tags, and search transactions by date or account. |
| Planning | Set monthly and category budgets, track savings goals, and manage subscriptions, recurring payments and debts. |
| Analysis | Compare monthly cash flow, explore spending by category and weekday, and review rule-based insights. |
| Forecasting | Project six months of balances from recurring entries. Confirm each due occurrence before it enters the ledger. |
| Reports | Export monthly activity as CSV or print a report and save it as a PDF. |
| Preferences | Switch between light and dark themes, collapse the desktop sidebar, or use the bottom navigation on mobile. |

## Example — borrowing and repayment

Suppose a friend lends you LKR 5,000 in cash.

1. In **Transactions**, select **Borrowed money**, enter a unique description, choose **Cash**, and fill in the amount and due date.
2. Save the transaction. Cash increases by LKR 5,000 and a linked loan appears under **Debts**. Earned income stays unchanged.
3. Under **Debts**, select **Repay** and pay LKR 2,000 from **Bank**. The bank balance falls by LKR 2,000 and the remaining debt becomes LKR 3,000.

FinTrack records these entries locally. It cannot move real money or connect to a bank.

## Storage and backups

**Clearing site data can permanently erase the ledger.** Records belong to the current browser profile and site address. Devices, browsers and different ports do not automatically share records.

- Use **Settings → Download backup** to save a private JSON copy before changing devices or hosting addresses.
- Use **Settings → Restore JSON** to import a backup. Confirming a restore replaces the current ledger. CSV reports cannot restore a ledger.
- Keep backups out of public repositories. The optional PIN hides the interface. It does not encrypt stored records or backup files.
- Browser storage is limited. If a save fails, export the current ledger before freeing space.

## Implementation

Amounts use integer minor units to keep calculations exact. Opening balances are separate from income, and transfers affect individual accounts without changing total income or expenses.

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | Application shell and script loading order |
| [styles/](styles/) | Responsive layouts, themes and design tokens |
| [src/app.js](src/app.js) | Navigation, forms and application commands |
| [src/state.js](src/state.js) | View state and saved preferences |
| [src/domain/](src/domain/) | Financial calculations, scheduling and validation |
| [src/data/](src/data/) | localStorage persistence, fictional data, exports and PIN verification |
| [src/pages/](src/pages/) | Dashboard, ledger and settings views |
| [src/ui/](src/ui/) | Shared controls, navigation, SVG icons and SVG and Canvas charts |
| [sw.js](sw.js) | Offline caching of application files on HTTPS or localhost after the first successful load |

## Static hosting

Place `index.html`, `sw.js`, `src/` and `styles/` together at the publishing root. Preserve the folder structure so the relative links resolve. No package installation or server-side database is required.
