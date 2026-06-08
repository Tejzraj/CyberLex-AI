import base64

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from io import BytesIO
from backend.app.schemas import FIRRequest
from backend.ai_modules.fir_generator import generate_fir_bundle
from backend.app.core import get_current_user

router = APIRouter()

@router.post('/generate')
def generate_fir(payload: FIRRequest, user=Depends(get_current_user)):
    assets = generate_fir_bundle(payload.dict())
    return {
        'message': 'FIR bundle generated successfully',
        'files': {
            'fir_report.pdf': base64.b64encode(assets['pdf']).decode('utf-8'),
            'fir_report.docx': base64.b64encode(assets['docx']).decode('utf-8'),
        },
    }

@router.get('/download')
def download_fir(file_type: str = 'pdf', user=Depends(get_current_user)):
    payload = {
        'complainant_name': 'Anonymous',
        'complainant_email': 'anon@cyberlex.ai',
        'incident_summary': 'Generated FIR report.',
        'incident_date': '2026-06-08',
        'suspect_details': 'Not specified',
        'location': 'Unknown',
    }
    assets = generate_fir_bundle(payload)
    if file_type == 'pdf':
        media_type = 'application/pdf'
        filename = 'fir_report.pdf'
        content = assets['pdf']
    elif file_type == 'docx':
        media_type = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        filename = 'fir_report.docx'
        content = assets['docx']
    else:
        raise HTTPException(status_code=400, detail='Invalid file type requested')

    return StreamingResponse(BytesIO(content), media_type=media_type, headers={'Content-Disposition': f'attachment; filename={filename}'})
