from io import BytesIO
from docx import Document
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas


def build_fir_docx(payload: dict[str, str]) -> bytes:
    doc = Document()
    doc.add_heading('FIR / Complaint Draft', level=1)
    doc.add_paragraph(f"Complainant Name: {payload['complainant_name']}")
    doc.add_paragraph(f"Email: {payload['complainant_email']}")
    doc.add_paragraph(f"Date of Incident: {payload['incident_date']}")
    doc.add_paragraph(f"Location: {payload['location']}")
    doc.add_paragraph('')
    doc.add_paragraph('Incident Summary:')
    doc.add_paragraph(payload['incident_summary'])
    doc.add_paragraph('')
    doc.add_paragraph('Suspect / Fraudster Details:')
    doc.add_paragraph(payload['suspect_details'])
    doc.add_paragraph('')
    doc.add_paragraph('Legal Recommendation:')
    doc.add_paragraph('It is advised to file this complaint under relevant cybercrime and IT Act sections, attach all digital evidence, and notify the local cybercrime cell.')
    stream = BytesIO()
    doc.save(stream)
    return stream.getvalue()


def build_fir_pdf(payload: dict[str, str]) -> bytes:
    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=letter)
    pdf.setTitle('CyberLex FIR Report')
    pdf.setFont('Helvetica-Bold', 16)
    pdf.drawString(50, 750, 'CyberLex AI - FIR / Complaint Report')
    pdf.setFont('Helvetica', 11)
    y = 720
    for label, value in [
        ('Complainant Name', payload['complainant_name']),
        ('Email', payload['complainant_email']),
        ('Incident Date', payload['incident_date']),
        ('Location', payload['location']),
    ]:
        pdf.drawString(50, y, f'{label}: {value}')
        y -= 20
    y -= 10
    pdf.drawString(50, y, 'Incident Summary:')
    y -= 20
    pdf.setFont('Helvetica', 10)
    for line in payload['incident_summary'].split('\n'):
        pdf.drawString(60, y, line)
        y -= 15
    y -= 10
    pdf.setFont('Helvetica-Bold', 11)
    pdf.drawString(50, y, 'Suspect / Fraudster Details:')
    y -= 20
    pdf.setFont('Helvetica', 10)
    for line in payload['suspect_details'].split('\n'):
        pdf.drawString(60, y, line)
        y -= 15
    pdf.showPage()
    pdf.save()
    buffer.seek(0)
    return buffer.getvalue()
