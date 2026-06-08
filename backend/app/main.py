from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.config import settings
from backend.routes.auth import router as auth_router
from backend.routes.admin import router as admin_router
from backend.routes.chat import router as chat_router
from backend.routes.scam import router as scam_router
from backend.routes.ocr import router as ocr_router
from backend.routes.fir import router as fir_router
from backend.utils.db import create_db_and_tables, seed_default_admin

app = FastAPI(
    title=settings.API_TITLE,
    version=settings.API_VERSION,
    description='CyberLex AI delivers cybercrime prevention, legal guidance, OCR evidence analysis, and scam intelligence.',
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

@app.on_event('startup')
def startup_event():
    create_db_and_tables()
    seed_default_admin()

app.include_router(auth_router, prefix='/auth', tags=['authentication'])
app.include_router(admin_router, prefix='/admin', tags=['admin'])
app.include_router(chat_router, prefix='/ai', tags=['ai'])
app.include_router(scam_router, prefix='/scam', tags=['scam'])
app.include_router(ocr_router, prefix='/ocr', tags=['ocr'])
app.include_router(fir_router, prefix='/fir', tags=['fir'])
