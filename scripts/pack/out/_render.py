
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page()
    pg.goto('file:///Users/ksq/Downloads/Money/scripts/pack/out/labels.html')
    pg.pdf(path='/Users/ksq/Downloads/Money/scripts/pack/out/04-Label-and-Warning-Sheets.pdf', format='A4', print_background=True,
           display_header_footer=True,
           header_template='<div></div>',
           footer_template='<div style="font-family:Helvetica,Arial;font-size:7pt;color:#8494a7;width:100%;padding:0 16mm;display:flex;justify-content:space-between;"><span>SellComply — Label and warning sheets</span><span class="pageNumber"></span></div>',
           margin={'top':'16mm','bottom':'18mm','left':'16mm','right':'16mm'})
    b.close()
