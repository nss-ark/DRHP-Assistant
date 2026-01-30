import requests
from bs4 import BeautifulSoup
import urllib3
import re

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
BASE_URL = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

def main():
    session = requests.Session()
    resp = session.get(BASE_URL, headers=HEADERS, verify=False)
    soup = BeautifulSoup(resp.content, 'html.parser')
    
    # 1. Hidden Inputs
    print("--- HIDDEN INPUTS ---")
    for inp in soup.find_all('input', type='hidden'):
        print(f"Name: {inp.get('name')}, Value: {inp.get('value')}")
        
    # 2. JS Code
    print("\n--- JS SEARCH ---")
    scripts = soup.find_all('script')
    for s in scripts:
        if s.string and 'searchFormNewsList' in s.string:
            print("Found JS Block:")
            # Print specifically the function
            print(s.string)

if __name__ == "__main__":
    main()
