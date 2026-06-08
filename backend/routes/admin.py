from fastapi import APIRouter, Depends, HTTPException
from backend.app.core import get_current_user
from backend.app.models import User

router = APIRouter()

@router.get('/stats')
def admin_stats(user: User = Depends(get_current_user)):
    if user.role != 'admin':
        raise HTTPException(status_code=403, detail='Admin access required')
    return {
        'platform': 'CyberLex AI',
        'users': 1,
        'active_sessions': 3,
        'model_requests': 76,
        'recent_incidents': 12,
    }
