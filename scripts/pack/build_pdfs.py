#!/usr/bin/env python3
"""Render the PDF deliverables (playbook + label sheets) with headless Chrome."""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)

data = json.load(open(os.path.join(ROOT, 'dist', 'data.json')))
countries = data['countries']
langs = data['langs']

CSS = """
@page { size: A4; margin: 18mm 16mm 20mm 16mm; }
* { box-sizing: border-box; }
body { font-family: -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#0a1b2a; font-size:9.6pt; line-height:1.45; margin:0; }
h1 { font-size:24pt; letter-spacing:-.03em; margin:0 0 6pt; }
h2 { font-size:15pt; margin:18pt 0 5pt; letter-spacing:-.02em; border-bottom:1.2pt solid #0a1b2a; padding-bottom:3pt; }
h3 { font-size:11pt; margin:12pt 0 3pt; }
p { margin:0 0 6pt; color:#1c2f42; }
ul,ol { margin:0 0 7pt; padding-left:14pt; }
li { margin:2pt 0; }
.small { font-size:8.4pt; color:#5b6a7d; }
.cover { height: 240mm; display:flex; flex-direction:column; justify-content:space-between; }
.brand { display:flex; align-items:center; gap:8pt; font-weight:700; font-size:13pt; }
.mark { width:22pt; height:22pt; border-radius:6pt; background:#0a1b2a; color:#5eead4; display:grid; place-items:center; font-size:13pt; }
.kicker { font-size:8.5pt; letter-spacing:.14em; text-transform:uppercase; color:#0f766e; font-weight:700; }
.rule { height:2pt; background:#0a1b2a; width:60pt; margin:10pt 0 14pt; }
.meta { font-size:9pt; color:#5b6a7d; }
.box { border:.8pt solid #cfd8e3; border-radius:5pt; padding:9pt 11pt; margin:8pt 0; }
.box.amber { background:#fdf4e5; border-color:#f3dfbe; }
.box.teal { background:#e6f4f1; border-color:#cfe7e1; }
table { width:100%; border-collapse:collapse; margin:6pt 0 10pt; font-size:8.6pt; }
th { text-align:left; background:#f0f3f7; border-bottom:.8pt solid #cfd8e3; padding:4pt 5pt; font-size:7.8pt; text-transform:uppercase; letter-spacing:.04em; color:#5b6a7d; }
td { border-bottom:.6pt solid #e3e8ef; padding:4.5pt 5pt; vertical-align:top; }
.country { page-break-before: always; }
.country h2 { margin-top:0; }
.tag { display:inline-block; font-size:7pt; text-transform:uppercase; letter-spacing:.05em; background:#eef2f7; border:.6pt solid #cfd8e3; padding:1pt 4pt; border-radius:3pt; color:#5b6a7d; }
.two { display:grid; grid-template-columns:1fr 1fr; gap:10pt; }
dl.kv { display:grid; grid-template-columns: 32mm 1fr; gap:2pt 6pt; margin:4pt 0 8pt; font-size:9pt; }
dl.kv dt { color:#5b6a7d; }
dl.kv dd { margin:0; }
.footer-note { font-size:7.8pt; color:#5b6a7d; border-top:.6pt dashed #cfd8e3; padding-top:5pt; margin-top:14pt; }
.label { border:1.2pt solid #0a1b2a; border-radius:3pt; padding:7pt 9pt; font-size:8.6pt; margin:8pt 0; }
.label .lh { display:flex; justify-content:space-between; border-bottom:.6pt solid #cfd8e3; padding-bottom:3pt; margin-bottom:5pt; font-weight:700; font-size:7.4pt; letter-spacing:.06em; text-transform:uppercase; }
.label .row { display:grid; grid-template-columns:34mm 1fr; gap:5pt; margin-bottom:3pt; }
.label .k { color:#5b6a7d; }
"""


def esc(s):
    return (str(s or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))


def scheme_block(label, info):
    if not info or not info.get('required'):
        return ''
    rows = [f'<dt>Register with</dt><dd>{esc(info.get("register"))}</dd>']
    if info.get('authority'):
        rows.append(f'<dt>Authority</dt><dd>{esc(info["authority"])}</dd>')
    if info.get('idLabel'):
        rows.append(f'<dt>Identifier</dt><dd>{esc(info["idLabel"])}</dd>')
    if info.get('notes'):
        rows.append(f'<dt>Watch out</dt><dd>{esc(info["notes"])}</dd>')
    url = f'<div class="small">{esc(info.get("url"))}</div>' if info.get('url') else ''
    return f'<h3>{esc(label)}</h3><dl class="kv">{"".join(rows)}</dl>{url}'


def playbook_html():
    parts = []
    parts.append(f"""<div class="cover">
      <div>
        <div class="brand"><div class="mark">✓</div> SellComply</div>
        <div style="margin-top:60mm">
          <div class="kicker">EU Compliance Pack · 2026</div>
          <h1 style="margin-top:8pt">The 27-market<br/>registration playbook</h1>
          <div class="rule"></div>
          <p style="font-size:11pt;max-width:120mm">What to register, in which order, with which register, and which
          number the marketplaces validate — for every EU member state.</p>
        </div>
      </div>
      <div class="meta">
        Version 1.0 · data checked 8 December 2026<br/>
        sellcomply.eu · not legal advice
      </div>
    </div>""")

    parts.append("""<h2 style="page-break-before:always">How to use this playbook</h2>
    <p>Work in this order. Doing it out of order is the main reason sellers pay twice.</p>
    <ol>
      <li><b>Fix the entity first.</b> Deciding who the producer is (you, your importer, your 3PL) determines which registrations you can even hold.</li>
      <li><b>Appoint the EU responsible person</b> if you are outside the EU. Nothing else works without it: marketplaces check it before they check EPR numbers.</li>
      <li><b>Register per market, per scheme.</b> Packaging always; WEEE for electricals; batteries for anything with a cell; textiles for clothing and household textiles.</li>
      <li><b>Sign with the collection scheme</b> and declare volumes. Registration alone does not discharge the obligation.</li>
      <li><b>Label the product and the listing</b> in the language of the destination market.</li>
      <li><b>Submit the numbers to every marketplace separately.</b> Amazon, eBay, Etsy and OTTO validate independently.</li>
    </ol>
    <div class="box teal"><b>The four schemes, in one line each.</b><br/>
      <b>Packaging</b> — the box, bag and bottle your product is sold in. Applies in all 27 states.<br/>
      <b>WEEE</b> — anything with a plug, a circuit or a battery. Brand-based registration.<br/>
      <b>Batteries</b> — loose cells and cells sealed into devices. A separate register in most states.<br/>
      <b>Textiles</b> — clothing, shoes, household textiles. Live in France, the Netherlands, Spain and spreading.
    </div>
    <div class="box amber"><b>What changed on 12 August 2026.</b> The Packaging and Packaging Waste Regulation
    (EU) 2025/40 applies, and marketplaces must obtain proof of EPR registration before enabling a listing.
    A missing number is now a listing block, not a future fine.</div>""")

    # cheat sheet
    rows = []
    for c in countries:
        p = c.get('packaging') or {}
        w = c.get('weee') or {}
        b = c.get('batteries') or {}
        rows.append(
            f"<tr><td><b>{esc(c['name'])}</b><div class='small'>{esc(c['code'])}</div></td>"
            f"<td>{esc(p.get('register') or '—')}</td>"
            f"<td>{esc(w.get('register') or '—')}</td>"
            f"<td>{esc(b.get('register') or '—')}</td></tr>"
        )
    parts.append(f"""<h2 style="page-break-before:always">Identifier cheat sheet — all 27 member states</h2>
    <p>The identifier column is what a marketplace form expects. The register column is who issues it.</p>
    <table><thead><tr><th>Country</th><th>Packaging</th><th>WEEE</th><th>Batteries</th></tr></thead>
    <tbody>{''.join(rows)}</tbody></table>
    <div class="footer-note">Entries marked as a summary in the online country pages should be confirmed on the
    national register before paying. Scheme operators change more often than the law does.</div>""")

    # detailed countries
    tier1 = [c for c in countries if c.get('tier') == 1]
    for c in tier1:
        body = [f'<div class="country"><div class="kicker">{esc(c["code"])} · {esc(c["localName"])}</div>',
                f'<h2>{esc(c["name"])}</h2>',
                f'<p>{esc(c["summary"])}</p>']
        body.append(scheme_block('Packaging EPR', c.get('packaging')))
        body.append(scheme_block('WEEE / electricals', c.get('weee')))
        body.append(scheme_block('Batteries', c.get('batteries')))
        body.append(scheme_block('Textiles', c.get('textiles')))
        body.append('<h3>Order of work</h3><ol>')
        body.append('<li>Confirm who the producer is for this market.</li>')
        body.append('<li>Register with the body above and save the confirmation PDF.</li>')
        body.append('<li>Sign with the collection scheme and file the first volume declaration.</li>')
        body.append('<li>Apply the national sorting marks and the GPSR label.</li>')
        body.append('<li>Submit the number to every marketplace where the product is listed.</li></ol>')
        if c.get('notes'):
            body.append('<div class="box"><b>Local details sellers get wrong</b><ul>')
            body += [f'<li>{esc(n)}</li>' for n in c['notes']]
            body.append('</ul></div>')
        body.append(f'<div class="footer-note">Languages for consumer information: {", ".join(c["languages"]).upper()}. '
                    f'Checked 8 December 2026.</div></div>')
        parts.append(''.join(body))

    # tier2 summaries
    parts.append('<h2 style="page-break-before:always">Summary — the remaining member states</h2>')
    parts.append('<p>Obligations apply in these markets as well. The operator names below should be confirmed on the '
                 'national register before you pay anything.</p>')
    for c in [x for x in countries if x.get('tier') == 2]:
        p = c.get('packaging') or {}
        parts.append(
            f'<div class="box"><b>{esc(c["name"])}</b> <span class="tag">{esc(c["code"])}</span>'
            f'<div style="margin-top:3pt">{esc(c["summary"])}</div>'
            f'<div class="small" style="margin-top:3pt">Packaging: {esc(p.get("register"))} · Authority: {esc(p.get("authority") or "national authority")}</div></div>'
        )

    # calendar + glossary
    parts.append("""<h2 style="page-break-before:always">Annual obligations calendar</h2>
    <p>Registration is a one-off. The recurring work is the declaration, and it is where fines usually start.</p>
    <table><thead><tr><th>When</th><th>What</th><th>Where it bites</th></tr></thead><tbody>
      <tr><td>January–March</td><td>Previous-year volume declarations</td><td>Germany, Netherlands, Belgium, Austria, Poland</td></tr>
      <tr><td>March–May</td><td>Packaging declarations and contributions</td><td>Italy (CONAI), Spain, Portugal</td></tr>
      <tr><td>April–June</td><td>WEEE and battery declarations</td><td>Most member states</td></tr>
      <tr><td>September–December</td><td>Forecasts for the next year, scheme re-pricing</td><td>Germany, France, Italy</td></tr>
      <tr><td>Any time</td><td>New product, new brand, new market</td><td>Register before the first sale, not after</td></tr>
    </tbody></table>
    <div class="box amber"><b>Do not guess the deadline.</b> Each scheme publishes its own date and its own late
    fee. Put the date in the calendar when you register, not when you remember.</div>

    <h2>Glossary</h2>
    <dl class="kv" style="grid-template-columns:40mm 1fr">
      <dt>EPR</dt><dd>Extended producer responsibility — the producer pays for collection and recycling.</dd>
      <dt>PPWR</dt><dd>Packaging and Packaging Waste Regulation (EU) 2025/40, applicable from 12 August 2026.</dd>
      <dt>GPSR</dt><dd>General Product Safety Regulation (EU) 2023/988, applicable from 13 December 2024.</dd>
      <dt>PRO</dt><dd>Producer responsibility organisation — the scheme you sign with.</dd>
      <dt>IDU / UIN</dt><dd>The French unique identifier, issued per scheme through ADEME’s SYDEREP register.</dd>
      <dt>LUCID</dt><dd>The German packaging register run by the ZSVR.</dd>
      <dt>Responsible person</dt><dd>The EU-established economic operator answerable for a product under GPSR Art. 16.</dd>
      <dt>Producer</dt><dd>The entity that first places the packaged product on the market of a member state.</dd>
    </dl>

    <h2>Appendix A — Before you submit to a marketplace</h2>
    <table><thead><tr><th>Check</th><th>Why it fails</th></tr></thead><tbody>
      <tr><td>The number format matches the destination country</td><td>A French IDU pasted into the German field is rejected by the form</td></tr>
      <tr><td>The legal entity matches the seller account</td><td>Registrations are entity-bound; a rebrand breaks the lookup</td></tr>
      <tr><td>The brand on a WEEE registration matches the listing</td><td>WEEE registrations are brand-based in most states</td></tr>
      <tr><td>A scheme contract exists behind the register entry</td><td>The number passes the form and fails the audit</td></tr>
      <tr><td>The certificate PDF is saved and named by country and category</td><td>A case can ask for evidence, not just a number</td></tr>
      <tr><td>The listing carries the four Article 19 elements</td><td>A label on the parcel does not satisfy the listing requirement</td></tr>
      <tr><td>Warnings are in the language of the destination market</td><td>Article 19(d); English is not accepted in DE, FR, IT, ES</td></tr>
    </tbody></table>

    <h2>Appendix B — Questions to ask a responsible-person provider</h2>
    <ol>
      <li>Do you sign the mandate as the economic operator, or act as an agent for an importer?</li>
      <li>Which documents do you require before signature, and who keeps the technical file?</li>
      <li>What is the annual fee per brand, and per additional market?</li>
      <li>Who answers a market surveillance authority, and in which languages?</li>
      <li>What happens on termination — for how long do you keep the file?</li>
      <li>Will you confirm the appointment in writing for a marketplace compliance case?</li>
    </ol>

    <div class="footer-note">This playbook is a research document, not legal advice. Registers, fees and scheme
    operators change; every section names the official source to confirm against. Version 1.0, 8 December 2026.
    © SellComply. Licensed for use inside the purchasing business.</div>""")
    return f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(parts)}</body></html>"


def labels_html():
    parts = ["""<div class="cover" style="height:auto">
      <div><div class="brand"><div class="mark">✓</div> SellComply</div>
      <div style="margin-top:40mm"><div class="kicker">Compliance pack · 2026</div>
      <h1 style="margin-top:8pt">Label and warning sheets</h1><div class="rule"></div>
      <p style="max-width:120mm">The Article 16(3) label block and the reference translations of the six most
      common hazard statements, in the languages of the ten largest EU markets.</p></div></div>
      <div class="meta">Replace every bracketed field. Keep the field names in the local language.<br/>
      Not a certified translation service.</div></div>"""]

    for l in langs:
        if not l.get('warnings'):
            continue
        w = l['warnings']
        parts.append(f"""<div class="country">
        <div class="kicker">{esc(l['native'])} · {esc(l['name'])}</div>
        <h2>{esc(l['name'])} label sheet</h2>
        <div class="label">
          <div class="lh"><span>[BRAND]</span><span>{esc(l['name'])}</span></div>
          <div class="row"><span class="k">{esc(l['manufacturer'])}</span><span>[MANUFACTURER LEGAL NAME]<br/>[POSTAL ADDRESS]<br/>[EMAIL]</span></div>
          <div class="row"><span class="k">{esc(l['responsible'])}</span><span>[EU RESPONSIBLE PERSON]<br/>[POSTAL ADDRESS]<br/>[EMAIL]</span></div>
          <div class="row"><span class="k">{esc(l['product'])}</span><span>[PRODUCT NAME] · Model [MODEL]<br/>{esc(l['batch'])}: [BATCH]</span></div>
          <div class="row"><span class="k">{esc(l['safety'])}</span><span>{esc(w.get('battery'))}</span></div>
        </div>
        <h3>Reference hazard statements</h3>
        <table><thead><tr><th>Hazard</th><th>Text to print</th></tr></thead><tbody>
          <tr><td>Age — under 3</td><td>{esc(w.get('age3'))}</td></tr>
          <tr><td>Choking — small parts</td><td>{esc(w.get('choking'))}</td></tr>
          <tr><td>Button / coin battery</td><td>{esc(w.get('battery'))}</td></tr>
          <tr><td>Suffocation — plastic bag</td><td>{esc(w.get('suffocation'))}</td></tr>
          <tr><td>Water</td><td>{esc(w.get('water'))}</td></tr>
          <tr><td>Heat / open flame</td><td>{esc(w.get('heat'))}</td></tr>
        </tbody></table>
        <div class="footer-note">Reference translation. For toys, cosmetics, medical devices and PPE the sector
        labelling rules apply on top of the GPSR and should be checked separately.</div></div>""")

    parts.append("""<div class="country"><h2>How to place the label</h2>
      <ul>
        <li>On the product, its packaging, the parcel or an accompanying document inside the parcel (GPSR Art. 16(3)).</li>
        <li>Keep the manufacturer and responsible-person blocks identical in wording to the marketplace listing (Art. 19).</li>
        <li>Use one label per language only where the market requires it; a multi-language label is accepted if each block is complete.</li>
        <li>Do not cover CE marking, the crossed-out wheelie bin or any sector-specific mark when applying it.</li>
      </ul>
      <div class="footer-note">© SellComply · version 1.0 · 8 December 2026.</div></div>""")
    return f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(parts)}</body></html>"""


def render(html_path, pdf_path, title):
    script = f"""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page()
    pg.goto('file://{html_path}')
    pg.pdf(path='{pdf_path}', format='A4', print_background=True,
           display_header_footer=True,
           header_template='<div></div>',
           footer_template='<div style="font-family:Helvetica,Arial;font-size:7pt;color:#8494a7;width:100%;padding:0 16mm;display:flex;justify-content:space-between;"><span>{title}</span><span class="pageNumber"></span></div>',
           margin={{'top':'16mm','bottom':'18mm','left':'16mm','right':'16mm'}})
    b.close()
"""
    tmp = os.path.join(OUT, '_render.py')
    open(tmp, 'w').write(script)
    subprocess.run([sys.executable, tmp], check=True)


if __name__ == '__main__':
    h1 = os.path.join(OUT, 'playbook.html')
    open(h1, 'w').write(playbook_html())
    render(h1, os.path.join(OUT, '01-EU-Compliance-Playbook.pdf'), 'SellComply — EU Compliance Playbook 2026')

    h2 = os.path.join(OUT, 'labels.html')
    open(h2, 'w').write(labels_html())
    render(h2, os.path.join(OUT, '04-Label-and-Warning-Sheets.pdf'), 'SellComply — Label and warning sheets')

    print('pdfs built')
