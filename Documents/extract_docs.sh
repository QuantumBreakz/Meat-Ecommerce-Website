#!/bin/bash
cd /Users/aliahmed/Downloads/Projects/Important/Beef/Documents
echo "Extracting DOCX..."
textutil -stdout -txt TEZA_PRD_v1.docx > prd_extracted.txt

echo "Setting up Python venv for PDF extraction..."
python3 -m venv .venv
source .venv/bin/activate
pip install pypdf

echo "Extracting PDFs..."
python3 -c "
from pypdf import PdfReader

def extract_pdf(pdf_path, txt_path):
    reader = PdfReader(pdf_path)
    with open(txt_path, 'w') as f:
        for page in reader.pages:
            t = page.extract_text()
            if t: f.write(t + '\n')

try:
    extract_pdf('TEZA_Functional_Requirements_Full_Customisation_MVP.pdf', 'reqs_extracted.txt')
    extract_pdf('Meat_Platform_Project_Plan_PostgreSQL.pdf', 'plan_extracted.txt')
    print('Extraction complete.')
except Exception as e:
    print('Error during PDF extraction:', e)
"
