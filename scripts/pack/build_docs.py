#!/usr/bin/env python3
"""Build the editable DOCX templates that ship in the compliance pack."""
import os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = os.path.join(os.path.dirname(__file__), 'out')
os.makedirs(OUT, exist_ok=True)

INK = RGBColor(0x0A, 0x1B, 0x2A)
MUTED = RGBColor(0x5B, 0x6A, 0x7D)
ACCENT = RGBColor(0x0F, 0x76, 0x6E)


def base_doc(title, subtitle):
    doc = Document()
    for section in doc.sections:
        section.top_margin = Cm(2.2)
        section.bottom_margin = Cm(2.0)
        section.left_margin = Cm(2.4)
        section.right_margin = Cm(2.4)

    style = doc.styles['Normal']
    style.font.name = 'Calibri'
    style.font.size = Pt(10.5)
    style.font.color.rgb = INK
    style.paragraph_format.space_after = Pt(6)
    style.paragraph_format.line_spacing = 1.15

    for name, size in (('Heading 1', 18), ('Heading 2', 13), ('Heading 3', 11)):
        s = doc.styles[name]
        s.font.name = 'Calibri'
        s.font.size = Pt(size)
        s.font.color.rgb = INK
        s.font.bold = True
        s.paragraph_format.space_before = Pt(14 if name != 'Heading 1' else 10)
        s.paragraph_format.space_after = Pt(4)

    header = doc.sections[0].header
    hp = header.paragraphs[0]
    hp.text = 'SellComply · EU Compliance Pack'
    hp.runs[0].font.size = Pt(8)
    hp.runs[0].font.color.rgb = MUTED

    footer = doc.sections[0].footer
    fp = footer.paragraphs[0]
    fp.text = 'sellcomply.eu · checked 8 December 2026 · not legal advice'
    fp.runs[0].font.size = Pt(8)
    fp.runs[0].font.color.rgb = MUTED

    doc.add_paragraph(title).runs[0].font.size = Pt(24)
    doc.paragraphs[-1].runs[0].font.bold = True
    p = doc.add_paragraph(subtitle)
    p.runs[0].font.color.rgb = MUTED
    p.runs[0].font.size = Pt(11)
    doc.add_paragraph('')
    return doc


def bullets(doc, items):
    for it in items:
        doc.add_paragraph(it, style='List Bullet')


def numbered(doc, items):
    for it in items:
        doc.add_paragraph(it, style='List Number')


def table(doc, headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = 'Light Grid Accent 1'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = t.rows[0].cells
    for i, h in enumerate(headers):
        hdr[i].text = h
        for run in hdr[i].paragraphs[0].runs:
            run.font.size = Pt(9)
            run.font.bold = True
    for r in rows:
        cells = t.add_row().cells
        for i, v in enumerate(r):
            cells[i].text = str(v)
            for run in cells[i].paragraphs[0].runs:
                run.font.size = Pt(9)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Cm(w)
    doc.add_paragraph('')
    return t


def note(doc, text):
    p = doc.add_paragraph(text)
    p.runs[0].font.size = Pt(9)
    p.runs[0].font.italic = True
    p.runs[0].font.color.rgb = MUTED


# ---------------------------------------------------------------- mandate
def mandate():
    doc = base_doc(
        'EU Responsible Person Mandate',
        'Appointment under Article 16 of Regulation (EU) 2023/988 and Article 4(3) of Regulation (EU) 2019/1020',
    )
    doc.add_heading('1. Parties', level=1)
    table(
        doc,
        ['Party', 'Role', 'Details'],
        [
            ['[MANUFACTURER LEGAL NAME]', 'Manufacturer', 'Registered address, company number, country'],
            ['[RESPONSIBLE PERSON LEGAL NAME]', 'Responsible person', 'Registered address in the EU, company number'],
        ],
        widths=[5.5, 4, 7],
    )

    doc.add_heading('2. Background', level=1)
    doc.add_paragraph(
        'The Manufacturer places consumer products on the market of the European Union. Regulation (EU) 2023/988 '
        '(the General Product Safety Regulation, "GPSR") applies from 13 December 2024 and provides in Article 16(1) '
        'that a product may not be placed on the market unless an economic operator established in the Union is '
        'responsible for the tasks set out in Article 4(3) of Regulation (EU) 2019/1020. The Manufacturer is not '
        'established in the Union and appoints the Responsible Person on the terms below.'
    )

    doc.add_heading('3. Appointment', level=1)
    doc.add_paragraph(
        'The Manufacturer appoints the Responsible Person, and the Responsible Person accepts the appointment, as '
        'the economic operator responsible for the products listed in Annex A for the purposes of Article 16 of the GPSR.'
    )

    doc.add_heading('4. Tasks of the Responsible Person', level=1)
    numbered(
        doc,
        [
            'Hold, or have access to, the technical documentation referred to in Article 9(2) of the GPSR and, where applicable, the EU declaration of conformity.',
            'Verify, regularly and at least once every twelve months, that the product complies with the technical documentation and with Article 9(5), (6) and (7) of the GPSR, and keep evidence of those checks.',
            'Provide market surveillance authorities, on reasoned request, with all information and documentation necessary to demonstrate conformity, in a language those authorities can understand.',
            'Cooperate with market surveillance authorities on any action to eliminate or mitigate the risks posed by the product.',
            'Where the product presents a risk, inform the Manufacturer without delay and support the withdrawal or recall.',
            'Act as the single point of contact for the authorities in relation to the products listed in Annex A.',
        ],
    )

    doc.add_heading('5. Obligations of the Manufacturer', level=1)
    numbered(
        doc,
        [
            'Provide the Responsible Person with the complete technical file before the first product is placed on the market, and update it whenever the product changes.',
            'Keep the Responsible Person informed of any change to the brand, the product range, the manufacturing site or the applicable standards.',
            'Maintain the risk assessment required by Article 9 of the GPSR and share it with the Responsible Person.',
            'Notify the Responsible Person immediately of any accident, complaint or authority enquiry relating to the products.',
            'Keep the traceability information required by Article 10 of the GPSR for ten years.',
        ],
    )

    doc.add_heading('6. Costs and duration', level=1)
    doc.add_paragraph(
        'The annual fee is [AMOUNT] EUR, payable [annually in advance]. The appointment takes effect on [DATE] and '
        'continues until terminated by either party with [30] days written notice. Termination does not affect '
        'products already placed on the market; the Responsible Person keeps the file for a further period of '
        'twelve months so that an authority enquiry can still be answered.'
    )

    doc.add_heading('7. Liability and governing law', level=1)
    doc.add_paragraph(
        'Each party is responsible for its own acts and omissions. The Responsible Person is not liable for defects '
        'in the product or for information withheld by the Manufacturer. This mandate is governed by the law of '
        '[MEMBER STATE] and the courts of [CITY] have jurisdiction.'
    )

    doc.add_heading('8. Signatures', level=1)
    table(
        doc,
        ['For the Manufacturer', 'For the Responsible Person'],
        [
            ['Name: ______________________\nPosition: ___________________\nDate: _______________________\nSignature: __________________',
             'Name: ______________________\nPosition: ___________________\nDate: _______________________\nSignature: __________________'],
        ],
        widths=[8, 8],
    )

    doc.add_page_break()
    doc.add_heading('Annex A — Products covered', level=1)
    doc.add_paragraph(
        'List every brand, category and model covered. An authority will compare this list with the products it '
        'finds on the market, so update it before adding a product family.'
    )
    table(
        doc,
        ['Brand', 'Product family', 'Models / identifiers', 'Standards applied'],
        [['[BRAND]', '[e.g. wireless earbuds]', '[X1, X2]', '[EN 62368-1, EN 55032, EN 50663]']],
        widths=[4, 4.5, 4, 4],
    )
    note(
        doc,
        'This template is a commercial document, not legal advice. Have it reviewed under the law of the member state '
        'where the responsible person is established.',
    )
    doc.save(os.path.join(OUT, '02-EU-Responsible-Person-Mandate.docx'))


# ---------------------------------------------------------------- risk assessment
def risk_assessment():
    doc = base_doc(
        'GPSR Risk Assessment',
        'Internal risk analysis required by Article 9 of Regulation (EU) 2023/988',
    )
    table(
        doc,
        ['Product', 'Model / batch', 'Assessor', 'Date', 'Version'],
        [['[PRODUCT NAME]', '[MODEL]', '[NAME]', '[DATE]', '1.0']],
        widths=[5, 3.5, 3.5, 2.5, 2],
    )

    doc.add_heading('1. Product description', level=1)
    doc.add_paragraph(
        'Describe the product, its intended use, the population that will use it (including vulnerable consumers), '
        'the materials in contact with the user, the power source and the conditions of normal use and foreseeable misuse.'
    )
    doc.add_paragraph('[DESCRIPTION]')

    doc.add_heading('2. Applicable rules', level=1)
    bullets(
        doc,
        [
            'GPSR (EU) 2023/988 — general safety requirement, Article 5.',
            'Sector legislation, where applicable: [e.g. Radio Equipment Directive 2014/53/EU, RoHS 2011/65/EU].',
            'Harmonised standards applied: [list numbers and titles].',
        ],
    )

    doc.add_heading('3. Hazard identification and evaluation', level=1)
    table(
        doc,
        ['Hazard', 'Foreseeable scenario', 'Severity', 'Likelihood', 'Risk', 'Mitigation / evidence'],
        [
            ['Choking', 'Small parts detach in use; child under 3 puts them in the mouth', 'High', 'Medium', 'High', 'Pull test per EN 71-1; age warning on pack and listing'],
            ['Battery ingestion', 'Button cell accessible through the battery door', 'High', 'Low', 'High', 'Screw-fixed door; warning in every destination language'],
            ['Heat / fire', 'Charging with a non-compliant adapter', 'Medium', 'Medium', 'Medium', 'Charging circuit per EN 62368-1; instructions'],
            ['Electrical shock', 'Damage to the USB connector', 'High', 'Low', 'Medium', 'Insulation and creepage distances per EN 62368-1'],
            ['Chemical', 'Restricted substance in the housing', 'Medium', 'Low', 'Low', 'RoHS test report from the supplier'],
            ['', '', '', '', '', ''],
        ],
        widths=[2.8, 5.2, 1.8, 1.9, 1.6, 5.2],
    )

    doc.add_heading('4. Conclusion', level=1)
    doc.add_paragraph(
        'With the mitigations above applied and documented, the product meets the general safety requirement of '
        'Article 5 of the GPSR. Residual risks are communicated in the instructions and on the label in the language '
        'of each member state where the product is offered.'
    )

    doc.add_heading('5. Review', level=1)
    doc.add_paragraph(
        'Review this assessment whenever the design, the supplier, the materials or the destination markets change, '
        'and at least once every twelve months. Keep the signed version with the technical file for ten years.'
    )
    table(
        doc,
        ['Prepared by', 'Reviewed by', 'Date'],
        [['[NAME, POSITION]', '[NAME, POSITION]', '[DATE]']],
        widths=[6, 6, 4],
    )

    doc.add_page_break()
    doc.add_heading('Worked example — wireless earbuds', level=1)
    doc.add_paragraph(
        'A UK seller shipping earbuds to Germany, France, Italy and Spain. The product contains a lithium button '
        'cell in the charging case, a USB-C port and silicone ear tips.'
    )
    table(
        doc,
        ['Hazard', 'Scenario', 'Severity', 'Likelihood', 'Risk', 'Mitigation'],
        [
            ['Choking', 'Ear tip detaches and is swallowed by a child', 'High', 'Medium', 'High', 'EN 71-1 pull test; spare tips in a sealed bag with a warning'],
            ['Battery', 'Case opened, button cell removed', 'High', 'Low', 'High', 'Ultrasonic-welded case; warning in DE/FR/IT/ES'],
            ['Hearing', 'Prolonged use above 85 dB', 'Medium', 'High', 'Medium', 'Volume limit per EN 50332; warning in the manual'],
            ['Skin', 'Silicone allergy', 'Low', 'Medium', 'Low', 'Silicone declaration; nickel-free metal parts'],
            ['EMC', 'Interference with other devices', 'Medium', 'Low', 'Low', 'EN 55032 / EN 55035 test report'],
        ],
        widths=[2.8, 5.2, 1.8, 1.9, 1.6, 5.2],
    )
    note(doc, 'Illustrative only. The severity and likelihood ratings are yours to set and defend.')
    doc.save(os.path.join(OUT, '03-GPSR-Risk-Assessment.docx'))


# ---------------------------------------------------------------- marketplace text
def marketplace():
    doc = base_doc(
        'Marketplace Submission Text',
        'Wording for Amazon, eBay and OTTO compliance forms',
    )
    doc.add_heading('1. Amazon — safety and EPR case text', level=1)
    doc.add_paragraph(
        'Use this when opening a case for a blocked listing. Keep it factual and short; attach the documents listed at the end.'
    )
    doc.add_paragraph(
        'Subject: GPSR Article 19 information and EPR registration for ASIN [ASIN] — [BRAND]\n\n'
        'Hello,\n\n'
        'Please find below the information required by Article 19 of Regulation (EU) 2023/988 for ASIN [ASIN].\n\n'
        'Manufacturer: [LEGAL NAME], [POSTAL ADDRESS], [EMAIL].\n'
        'EU responsible person: [LEGAL NAME], [POSTAL ADDRESS], [EMAIL].\n'
        'Product identification: [PRODUCT], model [MODEL], batch [BATCH].\n'
        'Safety information: [ONE-LINE SUMMARY OF WARNINGS, IN THE LANGUAGE OF THE MARKETPLACE].\n\n'
        'EPR: packaging registration number [NUMBER] issued by [REGISTER]; WEEE registration [NUMBER]; battery '
        'registration [NUMBER].\n\n'
        'Attached: mandate, registration certificates, label artwork, risk assessment summary.\n\n'
        'Kind regards,\n[NAME], [COMPANY]'
    )
    note(doc, 'Replace every bracket. Marketplaces reject submissions that still contain placeholders.')

    doc.add_heading('2. Amazon — EPR number pending', level=1)
    doc.add_paragraph(
        'Use this while a registration is in progress. Do not invent a number.\n\n'
        'Subject: EPR registration in progress for [COUNTRY] — account [SELLER ID]\n\n'
        'Hello,\n\n'
        'The packaging registration for [COUNTRY] is in progress with [REGISTER]. Application reference [REF], '
        'submitted on [DATE]. The statutory decision period is up to twelve weeks.\n\n'
        'We have restricted listings in [COUNTRY] until the number is issued and will submit it on receipt. '
        'Please confirm whether a temporary exemption can be applied to the remaining ASINs.\n\n'
        'Kind regards,\n[NAME]'
    )

    doc.add_heading('3. eBay — EPR form text', level=1)
    doc.add_paragraph(
        'eBay asks for the registration number per category and country in the seller compliance section. The text '
        'below is for the supporting message when a number is challenged.\n\n'
        'Registration holder: [LEGAL NAME], [ADDRESS].\n'
        'Country: [COUNTRY]. Category: [packaging / WEEE / batteries / textiles].\n'
        'Register: [REGISTER]. Number: [NUMBER]. Valid from: [DATE].\n'
        'Proof attached: certificate [FILE NAME].'
    )

    doc.add_heading('4. OTTO — product safety fields', level=1)
    doc.add_paragraph(
        'OTTO requires the manufacturer and responsible-person blocks plus the warning text in German. Use the label '
        'generator output verbatim; the German field labels are accepted by the form as free text.'
    )

    doc.add_heading('5. Email to a responsible-person provider', level=1)
    doc.add_paragraph(
        'Subject: Responsible person appointment — [BRAND], [CATEGORY], [MARKETS]\n\n'
        'Hello,\n\n'
        'We are looking for a responsible person under Article 16 of the GPSR for [N] SKUs in [CATEGORIES], sold into '
        '[MARKETS].\n\n'
        'Questions:\n'
        '1. Do you sign the mandate as the economic operator, or act as an agent for an importer?\n'
        '2. Which documents do you require before signature?\n'
        '3. What is the annual fee per brand, and per additional market?\n'
        '4. Who answers a market surveillance authority, and in which languages?\n\n'
        'Kind regards,\n[NAME]'
    )

    doc.add_heading('6. Documents to attach', level=1)
    bullets(
        doc,
        [
            'Signed responsible-person mandate.',
            'Registration certificates, one PDF per country and category.',
            'Label artwork showing manufacturer, responsible person, product ID and warnings.',
            'Risk assessment summary (first page only, if the full file is confidential).',
            'Declaration of conformity, where the product carries CE marking.',
        ],
    )
    doc.save(os.path.join(OUT, '05-Marketplace-Submission-Text.docx'))


# ---------------------------------------------------------------- DoC
def doc_of_conformity():
    doc = base_doc(
        'EU Declaration of Conformity',
        'Starter template for products covered by EMC, LVD, RoHS or RED',
    )
    doc.add_paragraph(
        'This declaration is issued under the sole responsibility of the manufacturer. Replace the bracketed fields '
        'and delete the directives that do not apply. A declaration that lists a directive the product does not '
        'fall under is worse than no declaration at all.'
    )

    table(
        doc,
        ['Field', 'Content'],
        [
            ['1. Product', '[PRODUCT NAME], model [MODEL], batch [BATCH]'],
            ['2. Manufacturer', '[LEGAL NAME], [POSTAL ADDRESS], [COUNTRY]'],
            ['3. Authorised representative in the EU', '[NAME, ADDRESS] — or "not applicable" if the manufacturer is established in the EU'],
            ['4. Object of the declaration', 'The product described above, including accessories supplied with it'],
            ['5. Statement', 'This declaration of conformity is issued under the sole responsibility of the manufacturer.'],
            ['6. Conformity', 'The object of the declaration is in conformity with the relevant Union harmonisation legislation: [DIRECTIVES].'],
            ['7. Standards', '[EN 62368-1:2020], [EN 55032:2015+A11:2020], [EN 55035:2017+A11:2020], [EN IEC 63000:2018]'],
            ['8. Notified body', 'Not applicable — self-declaration under [DIRECTIVE]. / [NB NUMBER] performed [TASK].'],
            ['9. Signature', '[NAME, POSITION], [PLACE], [DATE]'],
        ],
        widths=[6, 11],
    )

    doc.add_heading('Directive quick reference', level=1)
    table(
        doc,
        ['Directive', 'Applies to', 'Typical standards'],
        [
            ['EMC 2014/30/EU', 'Anything with electronics', 'EN 55032, EN 55035'],
            ['LVD 2014/35/EU', 'Mains voltage 50–1000 V AC', 'EN 62368-1'],
            ['RED 2014/53/EU', 'Radio equipment, incl. Bluetooth and Wi-Fi', 'EN 300 328, EN 301 489, EN 62368-1'],
            ['RoHS 2011/65/EU', 'Electrical and electronic equipment', 'EN IEC 63000'],
        ],
        widths=[4.5, 6.5, 6],
    )
    note(
        doc,
        'A DoC must be kept for ten years and be available to authorities on request. For high-risk categories a '
        'notified body is involved and the declaration changes form.',
    )
    doc.save(os.path.join(OUT, '06-Declaration-of-Conformity.docx'))


if __name__ == '__main__':
    mandate()
    risk_assessment()
    marketplace()
    doc_of_conformity()
    print('docx built:', sorted(os.listdir(OUT)))
