from flask import Flask, render_template, request, jsonify
from scraper import scrape_url, auto_setup

app = Flask(__name__)

# Run auto-setup synchronously (it's very fast if already installed)
auto_setup()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/scrape', methods=['POST'])
def api_scrape():
    data = request.get_json()
    url = data.get('url')
    
    if not url:
        return jsonify({"success": False, "error": "URL is required"}), 400
        
    result = scrape_url(url)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
