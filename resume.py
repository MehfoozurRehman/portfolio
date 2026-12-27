"""Build the portfolio's single-page PDF from its company and project groups."""
import json
import subprocess
from pathlib import Path

from pypdf import PdfReader
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

import utils.transport
import utils.session
root = Path(__file__).resolve().parent
source = json.loads(subprocess.check_output([
    'node', '--input-type=module', '-e',
    "import * as data from './src/content.mjs'; console.log(JSON.stringify(data))"
], cwd=root))
name = 'Mehfooz-ur-Rehman'
path = root / 'assets' / 'Mehfooz-ur-Rehman.pdf'
sheet = canvas.Canvas(str(path), pagesize=A4)
sheet.setTitle(name + ' | Lead Full-Stack Product Developer')
sheet.setAuthor(name)
ink, olive, grey = '#282820', '#506036', '#505247'
width, height = A4
left, right = 42, width - 42


def text(x, y, content, size=10.5, font='Helvetica', color=ink, align_right=False):
    sheet.setFillColor(HexColor(color))
    sheet.setFont(font, size)
    (sheet.drawRightString if align_right else sheet.drawString)(x, height-y, content)


def heading(y, title):
    text(left, y, title.upper(), 10, 'Helvetica-Bold', olive)
    sheet.setStrokeColor(HexColor('#c8ccbb'))
    sheet.line(left, height-y-6, right, height-y-6)
    return y + 25


def paragraph(y, content, x=left, size=10.5):
    for line in simpleSplit(content, 'Helvetica', size, right-x):
        text(x, y, line, size, color=grey)
        y += 15
    return y


text(left, 54, name, 30, 'Times-Bold')
text(left, 76, 'Lead Full-Stack Product Developer', 14, 'Helvetica-Bold')
text(right, 76, 'Samundri, Pakistan', 11, color=grey, align_right=True)
x = left
for label, url in [(source['email'], 'mailto:'+source['email']), ('LinkedIn', source['linkedin']),
                   ('GitHub', source['github']), ('Portfolio', 'https://mehfooz-ur-rehman.web.app/')]:
    text(x, 99, label, 10, 'Helvetica-Bold', olive)
    end = x + sheet.stringWidth(label, 'Helvetica-Bold', 10)
    sheet.linkURL(url, (x, height-102, end, height-88))
    x = end + 24

y = paragraph(126, 'Six years building software for schools, Amazon sellers and businesses. I work across web, desktop and backend systems and have shipped more than ten mobile apps for iOS and Android.')
y = heading(y + 14, 'Experience')
for company, role, date, _, projects in source['jobs']:
    text(left, y, company, 14, 'Helvetica-Bold')
    text(right, y, date, 10, color=grey, align_right=True)
    text(left, y + 16, role, 10.5, 'Helvetica-Bold', olive)
    y += 37
    for label, description, *_ in projects:
        text(left, y, label, 10, 'Helvetica-Bold')
        assert sheet.stringWidth(label, 'Helvetica-Bold', 10) < 127
        y = paragraph(y, description, left + 131, 10.5) + 6
    y += 18

y = heading(y, 'Education and training')
text(left, y, 'Virtual University of Pakistan', 12, 'Helvetica-Bold')
text(right, y, 'Apr 2019 – Jul 2023', 10, color=grey, align_right=True)
y = paragraph(y+16, 'Bachelor of Science in Computer Science')
y = paragraph(y+3, 'Earlier training included a six-month AutoCAD course and two years of electrical studies. I also taught AutoCAD at TEVTA in Samundri.')
y = heading(y+11, 'Technologies')
y = paragraph(y, 'TypeScript, React, Next.js, React Native, Expo, Node.js, Convex, PostgreSQL, Prisma, MongoDB, SQLite, Electron, Docker, Amazon SES and the Amazon Selling Partner API.')
assert y < height-22, y
sheet.save()
pdf = PdfReader(path)
assert len(pdf.pages) == 1 and len(pdf.pages[0]['/Annots']) == 4
assert all(item in pdf.pages[0].extract_text() for item in (name, 'Schooliee', 'Risala', 'LeadProfit', 'CrazyBeings Studios'))
print('Verified one page and four links. Bottom margin', round(height-y), 'points.')
