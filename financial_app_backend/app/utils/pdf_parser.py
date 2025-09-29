import pdfplumber

def parse_pdf(filepath):
    data = []
    with pdfplumber.open(filepath) as pdf:
        for page in pdf.pages:
            text = page.extract_text()
            data.append(text)
    return data
