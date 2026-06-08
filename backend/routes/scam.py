from fastapi import APIRouter, Depends
from backend.app.schemas import ScamAnalysisRequest
from backend.ai_modules.scam_detector import analyze_text
from backend.app.core import get_current_user

router = APIRouter()

@router.post('/analyze')
def analyze_scam(payload: ScamAnalysisRequest, user=Depends(get_current_user)):
    return analyze_text(payload.text, url=payload.url)
