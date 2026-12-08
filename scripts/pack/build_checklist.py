#!/usr/bin/env python3
"""Build the free one-page EU compliance checklist PDF."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)

from build_pdfs import CSS, render  # noqa: E402

GROUPS = [
    ('1 · Entity and responsible person', [
        'Decide who is the producer in each market (you, your importer, your 3PL).',
        'If you are outside the EU: appoint an EU responsible person in writing.',
        'Check the mandate names the products, the delegated tasks and the documentation hand-over.',
        'Put the responsible person’s name, postal address and email on the product, packaging or parcel.',
        'Create a Safety Business Gateway account for accident notifications.',
    ]),
    ('2 · Registrations per market', [
        'Packaging EPR registered in every market you ship to (LUCID, IDU, CONAI, BDO, …).',
        'Scheme contract signed and volumes licensed — not just the register entry.',
        'WEEE registration for every electrical or electronic product, by brand.',
        'Battery registration for loose cells and for cells sealed into devices.',
        'Textile EPR where the destination market runs a scheme (FR, NL, ES).',
        'The registration numbers match the legal entity on the seller account.',
    ]),
    ('3 · Labels and listing', [
        'GPSR Art. 16(3) label: manufacturer, EU responsible person, product ID, batch.',
        'Warnings translated into the language of each destination country.',
        'GPSR Art. 19 block in the listing: manufacturer, responsible person, product ID, warnings.',
        'WEEE symbol and battery marking where applicable.',
        'National sorting marks on packaging (Triman, German marks, national equivalents).',
        'CE marking and the declaration of conformity where the product requires it.',
    ]),
    ('4 · Documents', [
        'Risk assessment per product, dated and signed (GPSR Art. 9).',
        'Technical documentation kept for ten years (Art. 10).',
        'Traceability: suppliers and business customers.',
        'Declaration of conformity for CE-marked products.',
        'Recall procedure, even a one-page one.',
    ]),
    ('5 · Marketplaces', [
        'EPR numbers submitted country by country to Amazon.',
        'The same numbers submitted to eBay, Etsy and OTTO — each validates separately.',
        'Registration certificates saved as PDFs, named by country and category.',
        'A calendar entry for every declaration window in 2027.',
        'A review date: the rules changed four times in 2026.',
    ]),
]


def build():
    groups = []
    for title, items in GROUPS:
        lis = ''.join(f'<li><span class="box"></span>{item}</li>' for item in items)
        groups.append(f'<div class="group"><h3>{title}</h3><ul class="checks">{lis}</ul></div>')

    html = f"""<html><head><meta charset="utf-8"><style>{CSS}
      .group {{ margin-bottom: 14pt; break-inside: avoid; }}
      .group h3 {{ margin: 0 0 5pt; font-size: 11.5pt; }}
      ul.checks {{ list-style: none; padding: 0; margin: 0; }}
      ul.checks li {{ display: flex; gap: 7pt; align-items: flex-start; margin: 3.5pt 0; font-size: 9.6pt; }}
      .box {{ width: 9pt; height: 9pt; border: 1.1pt solid #0a1b2a; border-radius: 2pt; flex: 0 0 9pt; margin-top: 1.5pt; }}
      .head {{ border-bottom: 1.5pt solid #0a1b2a; padding-bottom: 8pt; margin-bottom: 14pt; }}
      .head .k {{ font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; color: #0f766e; font-weight: 700; }}
      .head h1 {{ font-size: 26pt; margin: 6pt 0 4pt; letter-spacing: -.03em; }}
      .foot {{ margin-top: 14pt; border-top: .6pt dashed #cfd8e3; padding-top: 6pt; font-size: 8pt; color: #5b6a7d; }}
    </style></head><body>
      <div class="head">
        <div class="k">SellComply · free checklist · 2026/2027</div>
        <h1>EU seller compliance checklist</h1>
        <p style="margin:0;color:#5b6a7d;font-size:9.5pt">26 items, in the order that avoids paying twice. Print it,
        work down it, and keep it with your technical file.</p>
      </div>
      {''.join(groups)}
      <div class="foot">
        Data checked 8 December 2026 · sellcomply.eu · not legal advice. The interactive version, with the register
        and identifier for each country, is at sellcomply.eu/checker.
      </div>
    </body></html>"""
    return html


if __name__ == '__main__':
    path = os.path.join(HERE, 'out', 'checklist.html')
    open(path, 'w').write(build())
    out = os.path.join(ROOT, 'public', 'eu-compliance-checklist.pdf')
    render(path, out, 'SellComply — EU seller compliance checklist')
    print('checklist built:', out)
