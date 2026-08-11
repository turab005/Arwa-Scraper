# 🕷️ Arwa Scraper — Intelligent Web Data Extraction

**Arwa Scraper** is a modern, full-stack web application built to automate data extraction from websites. It has evolved from a simple Python CLI script into a highly interactive, user-friendly tool featuring a premium glassmorphic UI, real-time currency conversion, and headless browser automation.

## ✨ Key Features

- **Dynamic Web Scraping:** Powered by **Playwright**, the app navigates to any provided URL, waits for the DOM to render, and extracts Page Titles, Descriptions, Headings, and Links.
- **Product Extraction Engine:** Specifically tuned to extract structured product data (Name, Price, Stock Status) from e-commerce sites (e.g., `books.toscrape.com`).
- **Real-Time Currency Conversion:** Automatically detects foreign currencies (£, €, ৳, etc.) and fetches live exchange rates via the `open.er-api.com` API to display real-time USD ($) conversions alongside the original price.
- **Premium UI/UX:** A stunning, responsive frontend built entirely with Vanilla HTML/CSS/JS. Features include a dark theme, glassmorphism containers, smooth CSS micro-animations, and dynamic DOM updates via Fetch API.
- **CSV Export:** Seamlessly exports the scraped product data into a `Scraped_Products.csv` file for data analysis.

## 🛠️ Tech Stack

- **Backend:** Python, Flask, Playwright, Pandas
- **Frontend:** Vanilla HTML5, CSS3, JavaScript (Fetch API)
- **External API:** Open Exchange Rates API

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/arwa-scraper.git
   cd arwa-scraper
   ```

2. **Install dependencies:**
   Make sure you have Python installed, then run:
   ```bash
   pip install flask playwright pandas requests
   playwright install
   ```

3. **Run the Flask server:**
   ```bash
   python app.py
   ```

4. **Access the Web UI:**
   Open your browser and navigate to `http://127.0.0.1:5000`

## 📸 Screenshots

*(Add your screenshots or a link to your video demonstration here!)*

---
A product by **Arwa Wave** — Python Automation & AI Solutions.
