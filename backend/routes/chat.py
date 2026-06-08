from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordBearer

from backend.app.schemas import ChatRequest
from backend.services.chat_service import ChatService
from backend.app.core import get_current_user

router = APIRouter()
service = ChatService()

@router.post('/chat')
def chat(payload: ChatRequest, user=Depends(get_current_user)):
    return service.create_response(payload)

@router.get('/legal-refresh')
def refresh_legal(user=Depends(get_current_user)):
    from app.services.legal_index import refresh_legal_embeddings
    return {'detail': refresh_legal_embeddings()}
