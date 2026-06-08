from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from backend.app.core import get_current_user
from backend.services.evidence_service import analyze_evidence
from pathlib import Path

router = APIRouter()
UPLOAD_DIR = Path(__file__).resolve().parent.parent / 'uploads'
UPLOAD_DIR.mkdir(exist_ok=True)

@router.post('/upload')
def upload_evidence(file: UploadFile = File(...), language: str = 'en', user=Depends(get_current_user)):
    extension = Path(file.filename).suffix.lower()
    if extension not in {'.png', '.jpg', '.jpeg', '.pdf'}:
        raise HTTPException(status_code=400, detail='Unsupported file type')
    target = UPLOAD_DIR / f'{file.filename}'
    with target.open('wb') as buffer:
        buffer.write(file.file.read())
    result = analyze_evidence(str(target), language=language)
    return {'file': file.filename, 'analysis': result}
