import subprocess
import sys
from playwright.sync_api import sync_playwright
import pandas as pd

# --- Configuration ---
TARGET_URL = "http://books.toscrape.com/"
OUTPUT_FILE = "Scraped_Products.csv"

def auto_setup():
    """This function secretly installs the required browser engine if the client doesn't have it."""
    try:
        # Checking if playwright engine is already installed
        with sync_playwright() as p:
            b = p.chromium.launch(headless=True)
            b.close()
    except Exception:
        print(">>> [First Time Setup] Downloading required core engine. Please wait a moment...")
        try:
            # Automatically running the install command for the client
            subprocess.check_call([sys.executable, "-m", "playwright", "install", "chromium"])
            print(">>> [Setup Complete] Engine installed successfully!")
        except Exception as e:
            print(f">>> [Error] Setup failed: {e}")
            sys.exit(1)

def run_arwa_scraper():
    print(">>> Starting Arwa Scraper...")
    
    with sync_playwright() as p:
        print(">>> Launching Automation Engine...")
        # Using Playwright's own rock-solid engine (No dependency on client's browsers)
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()
        
        print(f">>> Navigating to {TARGET_URL}...")
        page.goto(TARGET_URL)
        
        page.wait_for_selector("article.product_pod")
        
        products = page.query_selector_all("article.product_pod")
        print(f">>> Found {len(products)} products on the page. Extracting data...")
        
        scraped_data = []
        
        for product in products:
            title = product.query_selector("h3 a").get_attribute("title")
            price = product.query_selector("div.product_price .price_color").inner_text()
            stock = product.query_selector("div.product_price .instock.availability").inner_text().strip()
            
            scraped_data.append({
                "Product Name": title,
                "Price": price,
                "Stock Availability": stock
            })
            
            print(f"    -> Extracted: {title[:30]}... | {price}")
            
        browser.close()
        
        if scraped_data:
            df = pd.DataFrame(scraped_data)
            df.to_csv(OUTPUT_FILE, index=False, encoding='utf-8')
            print(f"\n>>> Success! Data saved to: '{OUTPUT_FILE}'")

if __name__ == "__main__":
    # First, run the secret auto-setup
    auto_setup()
    # Then, run the actual scraper
    run_arwa_scraper()