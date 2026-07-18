# 🕷️ Arwa Scraper — Automated Web Data Extraction Tool

A Python-based web scraper built with Playwright that extracts structured product data from a website and exports it to CSV.

## What It Does

Arwa Scraper navigates to a target webpage, waits for the content to load, and extracts:
- Product name
- Price
- Stock availability

The results are saved automatically to \`Scraped_Products.csv\`.

## Why It's Useful

Businesses often need to track competitor pricing, monitor product availability, or collect structured data from websites that don't offer an API. Arwa Scraper automates this instead of manual copy-pasting, and can be adapted to scrape any site with a similar structure.

## Tech Stack
- Python
- Playwright (browser automation)
- Pandas (CSV export)

## How to Run

\`\`\`bash
pip install playwright pandas
python scraper.py
\`\`\`

The script automatically installs the required browser engine on first run, no manual browser setup needed.

## Notes
- The current target URL is a public demo site (books.toscrape.com) used for testing.
- The scraper is built to be easily reconfigured for other websites by updating the target URL and CSS selectors.
- Always ensure scraping targets comply with the site's terms of service.

---
Part of the **Arwa Wave** automation toolkit.
