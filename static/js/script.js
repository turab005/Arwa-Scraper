document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('scrape-form');
    const urlInput = document.getElementById('target-url');
    const scrapeBtn = document.getElementById('scrape-btn');
    const loadingState = document.getElementById('loading-state');
    const resultsContainer = document.getElementById('results-container');
    const errorContainer = document.getElementById('error-container');
    const errorMessage = document.getElementById('error-message');
    
    // Result elements
    const resTitle = document.getElementById('res-title');
    const resDesc = document.getElementById('res-desc');
    const resHeadings = document.getElementById('res-headings');
    const resLinks = document.getElementById('res-links');
    
    // Products elements
    const productsContainer = document.getElementById('products-container');
    const resProducts = document.getElementById('res-products');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const url = urlInput.value.trim();
        if (!url) return;

        // UI Reset and Loading State
        scrapeBtn.classList.add('loading');
        scrapeBtn.disabled = true;
        
        resultsContainer.classList.add('hidden');
        errorContainer.classList.add('hidden');
        loadingState.classList.remove('hidden');
        
        // Dynamic loading text to look cool
        const loadingTexts = [
            "Initializing Automation Engine...",
            "Navigating to Target URL...",
            "Bypassing generic blockers...",
            "Parsing DOM structure...",
            "Extracting intelligent data..."
        ];
        
        const loadingTextEl = loadingState.querySelector('.loading-text');
        let textIndex = 0;
        const textInterval = setInterval(() => {
            textIndex = (textIndex + 1) % loadingTexts.length;
            loadingTextEl.textContent = loadingTexts[textIndex];
        }, 2000);

        try {
            const response = await fetch('/api/scrape', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url: url })
            });

            const result = await response.json();

            clearInterval(textInterval);
            loadingState.classList.add('hidden');
            
            if (result.success) {
                // Populate data
                const data = result.data;
                
                resTitle.textContent = data.title || 'No Title Found';
                resDesc.textContent = data.description || 'No Description Found';
                
                // Populate headings
                resHeadings.innerHTML = '';
                if (data.headings && data.headings.length > 0) {
                    data.headings.forEach(h => {
                        const li = document.createElement('li');
                        li.textContent = h;
                        resHeadings.appendChild(li);
                    });
                } else {
                    resHeadings.innerHTML = '<li>No headings extracted.</li>';
                }

                // Populate links
                resLinks.innerHTML = '';
                if (data.links && data.links.length > 0) {
                    data.links.forEach(l => {
                        const tr = document.createElement('tr');
                        
                        const tdText = document.createElement('td');
                        tdText.textContent = l.text.length > 50 ? l.text.substring(0, 50) + '...' : l.text;
                        
                        const tdUrl = document.createElement('td');
                        const a = document.createElement('a');
                        a.href = l.url;
                        a.target = '_blank';
                        a.textContent = l.url.length > 50 ? l.url.substring(0, 50) + '...' : l.url;
                        tdUrl.appendChild(a);
                        
                        tr.appendChild(tdText);
                        tr.appendChild(tdUrl);
                        resLinks.appendChild(tr);
                    });
                } else {
                    resLinks.innerHTML = '<tr><td colspan="2">No valid links extracted.</td></tr>';
                }

                // Populate Products (if any found)
                resProducts.innerHTML = '';
                if (data.products && data.products.length > 0) {
                    productsContainer.classList.remove('hidden');
                    data.products.forEach(p => {
                        const tr = document.createElement('tr');
                        
                        const tdName = document.createElement('td');
                        tdName.textContent = p.name;
                        
                        const tdPrice = document.createElement('td');
                        tdPrice.innerHTML = `<span class="orig-price">${p.price}</span> <span class="usd-price" style="color: var(--text-muted); font-size: 0.85rem; font-weight: normal; margin-left: 8px;"></span>`;
                        tdPrice.style.color = 'var(--success)';
                        tdPrice.style.fontWeight = 'bold';
                        
                        // Async convert to USD
                        convertToUSD(p.price, tdPrice.querySelector('.usd-price'));
                        
                        const tdStock = document.createElement('td');
                        tdStock.textContent = p.stock;
                        
                        tr.appendChild(tdName);
                        tr.appendChild(tdPrice);
                        tr.appendChild(tdStock);
                        resProducts.appendChild(tr);
                    });
                } else {
                    productsContainer.classList.add('hidden');
                }

                // Show results
                resultsContainer.classList.remove('hidden');
                
                // Scroll to results smoothly
                setTimeout(() => {
                    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);

            } else {
                throw new Error(result.error || 'Unknown error occurred during extraction.');
            }

        } catch (error) {
            clearInterval(textInterval);
            loadingState.classList.add('hidden');
            
            errorMessage.textContent = error.message;
            errorContainer.classList.remove('hidden');
        } finally {
            scrapeBtn.classList.remove('loading');
            scrapeBtn.disabled = false;
        }
    });

    // Helper function to fetch real-time exchange rates and convert
    function convertToUSD(priceStr, element) {
        if (!priceStr) return;
        
        // Match currency symbol and number (e.g., "£51.77", "€20", "৳100")
        const match = priceStr.match(/^([^\d\s]+)\s*([\d,.]+)/);
        if (!match) return;
        
        const symbol = match[1].trim();
        const amount = parseFloat(match[2].replace(/,/g, ''));
        
        let currencyCode = null;
        if (symbol === '£' || symbol === '£') currencyCode = 'GBP';
        else if (symbol === '€') currencyCode = 'EUR';
        else if (symbol === '৳') currencyCode = 'BDT';
        else if (symbol === '₹') currencyCode = 'INR';
        else if (symbol === 'A$') currencyCode = 'AUD';
        else if (symbol === 'C$') currencyCode = 'CAD';
        else if (symbol === '¥') currencyCode = 'JPY';
        
        if (currencyCode) {
            // Show a tiny loading indicator for conversion
            element.innerHTML = '<i class="ph ph-spinner" style="animation: spin 1s linear infinite;"></i>';
            
            // Use open Exchange Rate API (no key required, updates daily/hourly)
            fetch(`https://open.er-api.com/v6/latest/${currencyCode}`)
                .then(res => res.json())
                .then(data => {
                    if (data.rates && data.rates.USD) {
                        const converted = (amount * data.rates.USD).toFixed(2);
                        element.textContent = `(~$${converted} USD)`;
                    } else {
                        element.textContent = '';
                    }
                })
                .catch(() => {
                    element.textContent = '';
                });
        }
    }
});
