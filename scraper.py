import sys
import subprocess
from playwright.sync_api import sync_playwright

def auto_setup():
    """Installs playwright browser engine if missing."""
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(headless=True)
            b.close()
    except Exception:
        try:
            subprocess.check_call([sys.executable, "-m", "playwright", "install", "chromium"])
        except Exception as e:
            print(f"Setup failed: {e}")

def scrape_url(url):
    """Scrapes a given URL and extracts basic info (Title, Headings, Links) and specific products if found."""
    if not url.startswith('http'):
        url = 'https://' + url

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            try:
                page = browser.new_page()
                # Set a timeout of 15 seconds
                page.goto(url, timeout=15000, wait_until='domcontentloaded')
                
                title = page.title()
                
                # Extract meta description
                meta_desc_element = page.query_selector("meta[name='description']")
                meta_description = meta_desc_element.get_attribute("content") if meta_desc_element else "No description available."
                
                # Extract headings
                headings = []
                for tag in ['h1', 'h2', 'h3']:
                    elements = page.query_selector_all(tag)
                    for el in elements[:5]: # Get up to 5 of each
                        text = el.inner_text().strip()
                        if text:
                            headings.append(text)
                
                # Extract links
                links = []
                link_elements = page.query_selector_all('a')
                for el in link_elements[:10]: # Get up to 10 links
                    text = el.inner_text().strip()
                    href = el.get_attribute('href')
                    if text and href and not href.startswith('javascript'):
                        links.append({"text": text, "url": href})
                        
                # Extract original product data (Prices, Stock) if it's the books demo site or similar
                products = []
                product_pods = page.query_selector_all("article.product_pod")
                for pod in product_pods[:10]: # Get up to 10 products
                    prod_title_el = pod.query_selector("h3 a")
                    prod_title = prod_title_el.get_attribute("title") if prod_title_el else "Unknown"
                    
                    price_el = pod.query_selector("div.product_price .price_color")
                    price = price_el.inner_text() if price_el else "N/A"
                    
                    stock_el = pod.query_selector("div.product_price .instock.availability")
                    stock = stock_el.inner_text().strip() if stock_el else "N/A"
                    
                    if prod_title != "Unknown":
                        products.append({
                            "name": prod_title,
                            "price": price,
                            "stock": stock
                        })
                
                return {
                    "success": True,
                    "data": {
                        "url": url,
                        "title": title,
                        "description": meta_description,
                        "headings": headings,
                        "links": links,
                        "products": products
                    }
                }
            finally:
                browser.close()
    except Exception as e:
        return {
            "success": False,
            "error": f"Scraping Engine Error: {str(e)}"
        }