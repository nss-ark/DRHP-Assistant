import requests
from bs4 import BeautifulSoup
import urllib3

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

BASE_URL = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do"
START_URL = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
}

def get_titles(soup):
    titles = []
    for row in soup.find_all('tr'):
        cols = row.find_all('td')
        if len(cols) >= 2:
            link = cols[1].find('a')
            if link:
                titles.append(link.get_text(strip=True))
    return titles

def main():
    session = requests.Session()
    
    # Page 1
    print("--- Fetching Page 1 ---")
    resp1 = session.get(START_URL, headers=HEADERS, verify=False)
    soup1 = BeautifulSoup(resp1.content, 'html.parser')
    titles1 = get_titles(soup1)
    for t in titles1[:3]: print(f"P1: {t}")
    
    token = soup1.find("input", {"name": "org.apache.struts.taglib.html.TOKEN"})
    token_val = token.get("value") if token else ""
    print(f"Token: {token_val}")

    # Page 2
    # The link said: searchFormNewsList('n', '1')
    # This usually means nextValue='1'
    print("\n--- Fetching Page 2 ---")
    payload = {
        'nextValue': '1',
        'doListing': 'yes',
        'sid': '3',
        'ssid': '15',
        'smid': '10',
        'ssidhidden': '15',
        'smidhidden': '10',
        'loginEmail': '',
        'search': '',
        'fromDate': '',
        'toDate': '',
        'org.apache.struts.taglib.html.TOKEN': token_val
    }
    
    resp2 = session.post(BASE_URL, data=payload, headers=HEADERS, verify=False)
    soup2 = BeautifulSoup(resp2.content, 'html.parser')
    titles2 = get_titles(soup2)
    
    if not titles2:
        print("Page 2 has NO titles!")
        # Print part of body to see error
        print("Body preview:", soup2.body.get_text()[:200].replace('\n', ' '))
    else:
        for t in titles2[:3]: print(f"P2: {t}")
        
    if titles1 == titles2:
        print("\nERROR: Page 2 content is IDENTICAL to Page 1.")
    else:
        print("\nSUCCESS: Page 2 content differs.")

if __name__ == "__main__":
    main()
