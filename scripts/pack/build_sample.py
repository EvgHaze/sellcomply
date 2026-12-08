#!/usr/bin/env python3
"""Build the free 4-page sample PDF that is linked from the pack page."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)

from build_pdfs import CSS, esc, scheme_block, render  # noqa: E402

data = json.load(open(os.path.join(ROOT, 'dist', 'data.json')))
de = next(c for c in data['countries'] if c['code'] == 'DE')
fr = next(c for c in data['countries'] if c['code'] == 'FR')


def build():
    parts = [f"""<div class="cover">
      <div>
        <div class="brand"><div class="mark">✓</div> SellComply</div>
        <div style="margin-top:52mm">
          <div class="kicker">Free sample · 4 pages</div>
          <h1 style="margin-top:8pt">The 27-market<br/>registration playbook</h1>
          <div class="rule"></div>
          <p style="font-size:11pt;max-width:120mm">This is a sample of the paid pack: the Germany section in full,
          one page of the responsible-person mandate, and the table of contents.</p>
        </div>
      </div>
      <div class="meta">Version 1.0 · data checked 8 December 2026<br/>sellcomply.eu · not legal advice</div>
    </div>"""]

    parts.append("""<h2 style="page-break-before:always">What the full pack contains</h2>
    <table><thead><tr><th>File</th><th>Format</th><th>What it is for</th></tr></thead><tbody>
      <tr><td><b>01 · Registration playbook</b></td><td>PDF</td><td>27 countries, in the order you should work, plus two appendices</td></tr>
      <tr><td><b>02 · Responsible person mandate</b></td><td>DOCX</td><td>Editable appointment under GPSR Art. 16</td></tr>
      <tr><td><b>03 · Risk assessment</b></td><td>DOCX</td><td>Article 9 analysis with two worked examples</td></tr>
      <tr><td><b>04 · Label and warning sheets</b></td><td>PDF</td><td>Art. 16(3) label blocks in 10 languages</td></tr>
      <tr><td><b>05 · Marketplace submission text</b></td><td>DOCX</td><td>Amazon, eBay and OTTO wording, including a pending-registration case</td></tr>
      <tr><td><b>06 · Declaration of conformity</b></td><td>DOCX</td><td>DoC starter for EMC, LVD, RED and RoHS</td></tr>
    </tbody></table>
    <div class="box teal"><b>The order of work the pack is built around.</b><br/>
      1. Decide who the producer is · 2. Appoint the EU responsible person · 3. Register per market and scheme ·
      4. Sign with the collection scheme and declare volumes · 5. Label the product and the listing ·
      6. Submit the numbers to every marketplace separately.</div>
    <p style="margin-top:8pt">The sample continues with the Germany section, exactly as it appears in the full pack.</p>""")

    body = [f'<div class="country"><div class="kicker">{esc(de["code"])} · {esc(de["localName"])}</div>',
            f'<h2>{esc(de["name"])}</h2>',
            f'<p>{esc(de["summary"])}</p>']
    body.append(scheme_block('Packaging EPR', de.get('packaging')))
    body.append(scheme_block('WEEE / electricals', de.get('weee')))
    body.append(scheme_block('Batteries', de.get('batteries')))
    body.append('<h3>Order of work</h3><ol>')
    body.append('<li>Confirm who the producer is for this market.</li>')
    body.append('<li>Register with the body above and save the confirmation PDF.</li>')
    body.append('<li>Sign with the collection scheme and file the first volume declaration.</li>')
    body.append('<li>Apply the national sorting marks and the GPSR label.</li>')
    body.append('<li>Submit the number to every marketplace where the product is listed.</li></ol>')
    if de.get('notes'):
        body.append('<div class="box"><b>Local details sellers get wrong</b><ul>')
        body += [f'<li>{esc(n)}</li>' for n in de['notes']]
        body.append('</ul></div>')
    body.append(f'<div class="footer-note">Languages for consumer information: {", ".join(de["languages"]).upper()}. '
                f'Checked 8 December 2026. The full pack repeats this for all 27 member states.</div></div>')
    parts.append(''.join(body))

    parts.append(f"""<div class="country">
      <div class="kicker">Excerpt · 02 · Responsible person mandate</div>
      <h2>Appointment (extract)</h2>
      <p><b>2. Background.</b> The Manufacturer places consumer products on the market of the European Union.
      Regulation (EU) 2023/988 (the General Product Safety Regulation, “GPSR”) applies from 13 December 2024 and
      provides in Article 16(1) that a product may not be placed on the market unless an economic operator
      established in the Union is responsible for the tasks set out in Article 4(3) of Regulation (EU) 2019/1020.
      The Manufacturer is not established in the Union and appoints the Responsible Person on the terms below.</p>
      <p><b>3. Appointment.</b> The Manufacturer appoints the Responsible Person, and the Responsible Person accepts
      the appointment, as the economic operator responsible for the products listed in Annex A for the purposes of
      Article 16 of the GPSR.</p>
      <p><b>4. Tasks of the Responsible Person.</b></p>
      <ol>
        <li>Hold, or have access to, the technical documentation referred to in Article 9(2) of the GPSR and, where
        applicable, the EU declaration of conformity.</li>
        <li>Verify, regularly and at least once every twelve months, that the product complies with the technical
        documentation, and keep evidence of those checks.</li>
        <li>Provide market surveillance authorities, on reasoned request, with the information and documentation
        necessary to demonstrate conformity.</li>
        <li>Cooperate with authorities on any action to eliminate or mitigate a risk.</li>
        <li>Where the product presents a risk, inform the Manufacturer without delay and support a withdrawal or recall.</li>
      </ol>
      <div class="box amber"><b>This is a sample.</b> The full mandate adds the manufacturer’s obligations, the
      documentation hand-over clause, the fee and duration terms, and Annex A for the product list — as an editable
      DOCX and a signed-ready PDF.</div>
      <div class="footer-note">© SellComply · version 1.0 · 8 December 2026. This sample may be shared freely;
      the full pack is licensed to the purchasing business.</div>
    </div>""")

    return f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(parts)}</body></html>"


if __name__ == '__main__':
    html_path = os.path.join(HERE, 'out', 'sample.html')
    open(html_path, 'w').write(build())
    out_pdf = os.path.join(ROOT, 'public', 'sellcomply-sample.pdf')
    render(html_path, out_pdf, 'SellComply — free sample of the EU Compliance Pack')
    print('sample built:', out_pdf)
