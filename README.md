# Boca Aberta

An online newspaper project focused on accountability reporting with traceable evidence. Each story is tied to open archives and compared against official expenditure reports.

## What is included
- A static landing page with sections for stories, cases, comparisons, and sources.
- Sample data JSON files for archives, expenditures, stories, and cases.
- A simple client-side comparison that flags discrepancies beyond a 5% tolerance.

## Run locally
Because the page loads data with `fetch`, use a local web server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Data structure
- `data/archives.json`: archive records with totals and source references
- `data/expenditures.json`: reported totals by agency and year
- `data/stories.json`: published stories
- `data/cases.json`: open cases under investigation
- `data/sources.json`: descriptions of open archives and data sources
