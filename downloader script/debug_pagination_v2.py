import requests
from bs4 import BeautifulSoup
import urllib3
import re

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

BASE_URL = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": BASE_URL,
    "Origin": "https://www.sebi.gov.in"
}

def get_titles(soup):
    titles = []
    for row in soup.find_all('tr'):
        cols = row.find_all('td')
        if len(cols) >= 2:
            link = cols[1].find('a')
            if link:
                titles.append(link.get_text(strip=True))
    return titles[:3]

def main():
    session = requests.Session()
    
    print("--- Fetching P1 ---")
    resp = session.get("https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10", headers=HEADERS, verify=False)
    soup = BeautifulSoup(resp.content, 'html.parser')
    print("P1 Titles:", get_titles(soup))
    
    # 1. Search for JS function
    content = resp.text
    # Javascript is usually loosely written in script tags
    # function searchFormNewsList(val1, val2) { ... }
    match = re.search(r'function searchFormNewsList\s*\((.*?)\)\s*{(.*?)}', content, re.DOTALL)
    if match:
        print("\n[JS Found] searchFormNewsList args:", match.group(1))
        print("Body snippet:", match.group(2)[:300])
    
    # 2. Try Pagination without doListing
    token = soup.find("input", {"name": "org.apache.struts.taglib.html.TOKEN"})
    token_val = token.get("value") if token else ""
    
    print("\n--- Try Payload A (no doListing) ---")
    payload = {
        'nextValue': '1',
        # 'doListing': 'yes',  <-- commented out
        'sid': '3',
        'ssid': '15',
        'smid': '10',
        'ssidhidden': '15',
        'smidhidden': '10',
        # 'loginEmail': '',
        # 'search': '',
        # 'fromDate': '',
        # 'toDate': '',
        'org.apache.struts.taglib.html.TOKEN': token_val
    }
    resp2 = session.post(BASE_URL, data=payload, headers=HEADERS, verify=False)
    soup2 = BeautifulSoup(resp2.content, 'html.parser')
    print("P2 Titles:", get_titles(soup2))
    
    print("\n--- Try Payload B (with doListing, expected P1 repeat) ---")
    payload['doListing'] = 'yes'
    resp3 = session.post(BASE_URL, data=payload, headers=HEADERS, verify=False)
    soup3 = BeautifulSoup(resp3.content, 'html.parser')
    print("P2b Titles:", get_titles(soup3))

if __name__ == "__main__":
    main()
