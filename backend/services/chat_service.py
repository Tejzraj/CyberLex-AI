import os
from typing import Any

from backend.app.config import settings
from backend.app.schemas import ChatRequest
from backend.ai_modules.rag import query_legal_rag
from openai import OpenAI


class ChatService:
    def __init__(self) -> None:
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)

    def create_response(self, payload: ChatRequest) -> dict[str, Any]:
        rag_data = query_legal_rag(payload.message)
        prompt = self.build_prompt(payload.message, payload.language)
        response = self.client.responses.create(
            model='gpt-4o-mini',
            input=prompt,
        )
        answer = response.output_text if hasattr(response, 'output_text') else response.text
        return {
            'answer': answer,
            'source_documents': rag_data['source_documents'],
        }

    def build_prompt(self, message: str, language: str) -> str:
        translation_hint = ''
        if language != 'en':
            translation_hint = f"Respond in {language} while keeping the legal guidance professional.\n"
        return (
            f"{translation_hint}You are CyberLex AI, a cybercrime prevention and legal assistant. "
            f"Use the retrieved cyber law excerpts and evidence guidelines to answer the question.\n\nQuestion: {message}\n"
        )
