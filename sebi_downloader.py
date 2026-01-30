import requests
from bs4 import BeautifulSoup
import os
import time
import re
import urllib3
from datetime import datetime
import random

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# URLs
START_URL = "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10"
AJAX_URL = "https://www.sebi.gov.in/sebiweb/ajax/home/getnewslistinfo.jsp"

# Headers
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "*/*",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": START_URL,
    "Origin": "https://www.sebi.gov.in",
    "X-Requested-With": "XMLHttpRequest", # Important for AJAX
    "Connection": "keep-alive"
}

OUTPUT_DIR = "downloads"
START_DATE = datetime(2020, 3, 31)
END_DATE = datetime(2026, 1, 30)

def get_soup(content):
    return BeautifulSoup(content, 'html.parser')

def clean_filename(title):
    clean = re.sub(r'[\\/*?:"<>|]', "", title)
    return clean[:150].strip()

def parse_date(date_text):
    try:
        return datetime.strptime(date_text.strip(), "%b %d, %Y")
    except ValueError:
        return None

def download_file(pdf_url, date_obj, title, session):
    try:
        if not pdf_url:
            return

        year = str(date_obj.year)
        year_dir = os.path.join(OUTPUT_DIR, year)
        safe_title = clean_filename(title)
        if not safe_title: safe_title = f"doc_{date_obj.strftime('%Y%m%d')}"
            
        os.makedirs(year_dir, exist_ok=True)
        filename = f"{safe_title}.pdf"
        filepath = os.path.join(year_dir, filename)
        
        if os.path.exists(filepath):
            print(f"  [Exists] {filename}", flush=True)
            return

        print(f"  [Downloading] {title}...", flush=True)
        # Download usually works with GET on the viewer URL or direct link
        # We might need headers
        resp = session.get(pdf_url, headers=HEADERS, verify=False, stream=True)
        if resp.status_code == 200:
            with open(filepath, 'wb') as f:
                for chunk in resp.iter_content(chunk_size=8192):
                    f.write(chunk)
            print(f"  [Saved] {filepath}", flush=True)
        else:
            print(f"  [Error] Status {resp.status_code} for {pdf_url}", flush=True)
    except Exception as e:
        print(f"  [Exception] {title}: {e}", flush=True)

def get_pdf_link(detail_url, session):
    if not detail_url.startswith("http"): return None
    try:
        time.sleep(random.uniform(0.3, 1.0))
        resp = session.get(detail_url, headers=HEADERS, verify=False)
        soup = get_soup(resp.content)
        
        # 1. Iframe
        for iframe in soup.find_all('iframe'):
            src = iframe.get('src', '')
            if 'file=' in src:
                parts = src.split('file=')
                if len(parts) > 1:
                    return parts[1].split('&')[0]
        # 2. Embed
        for embed in soup.find_all('embed'):
            src = embed.get('src', '')
            if src.endswith('.pdf'): return src
        # 3. Direct
        for a in soup.find_all('a', href=True):
            if a['href'].endswith('.pdf'): return a['href']
    except:
        pass
    return None

def process_html_content(html_content, session):
    soup = get_soup(html_content)
    rows_processed = 0
    
    # Generic row finder
    for row in soup.find_all('tr'):
        cols = row.find_all('td')
        if len(cols) >= 2:
            date_text = cols[0].get_text(strip=True)
            link_tag = cols[1].find('a')
            if ',' not in date_text or not link_tag: continue
            
            title = link_tag.get_text(strip=True)
            href = link_tag.get('href')
            
            date_obj = parse_date(date_text)
            if not date_obj: continue
            
            if date_obj > END_DATE: continue
            if date_obj < START_DATE: 
                return True # Stop
            
            print(f"[{date_text}] Found: {title}", flush=True)
            pdf_url = get_pdf_link(href, session)
            if pdf_url:
                download_file(pdf_url, date_obj, title, session)
            else:
                print(f"  [Failed] No PDF link for {title}", flush=True)
            
            rows_processed += 1
            
    return False

def main():
    print(f"Starting downloader (AJAX Mode)...", flush=True)
    print(f"Range: {START_DATE.date()} to {END_DATE.date()}", flush=True)
    
    session = requests.Session()
    session.headers.update(HEADERS)
    
    # 1. Page 1 (Normal GET)
    print("Fetching Page 1...", flush=True)
    try:
        resp = session.get(START_URL, verify=False)
        if process_html_content(resp.content, session):
            print("Reached date limit on Page 1.")
            return
    except Exception as e:
        print(f"Fatal error Page 1: {e}")
        return

    # 2. Pagination (AJAX POST)
    # Params based on entry.js analysis
    # doDirect=1 -> Page 2
    # doDirect=2 -> Page 3
    page_num = 1 
    
    while True:
        # Paging Logic from JS:
        # nextValue=1 (static?)
        # next='n'
        # doDirect = current_page_index (so for Page 2, doDirect=1)
        
        do_direct = page_num 
        print(f"Fetching Page {page_num + 1} (doDirect={do_direct})...", flush=True)
        
        payload = {
            'nextValue': '1',
            'next': 'n',
            'search': '',
            'fromDate': '',
            'toDate': '',
            'fromYear': '',
            'toYear': '',
            'deptId': '',
            'sid': '3',
            'ssid': '15',
            'smid': '10',
            'ssidhidden': '15',
            'intmid': '-1',
            'sText': 'Filings',
            'ssText': 'Public Issues',
            'smText': 'Draft Offer Documents filed with SEBI',
            'doDirect': str(do_direct)
        }
        
        # Random sleep
        time.sleep(random.uniform(2.0, 4.0))
        
        try:
            resp = session.post(AJAX_URL, data=payload, verify=False)
            
            if "Unauthorized Activity" in resp.text:
                print("Blocked: Unauthorized Activity. Waiting 60s...", flush=True)
                time.sleep(60)
                continue
                
            # Response is: div1 #@# div2
            parts = resp.text.split("#@#")
            if len(parts) < 1:
                print("Invalid AJAX response.")
                break
                
            list_html = parts[0]
            if "No records found" in list_html:
                print("No more records.")
                break
                
            if process_html_content(list_html, session):
                print("Reached date limit. Stopping.")
                break
            
            page_num += 1
            
        except Exception as e:
            print(f"Error on Page {page_num + 1}: {e}", flush=True)
            time.sleep(10)

if __name__ == "__main__":
    main()
