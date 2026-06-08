from typing import List

import easyocr
from PIL import Image


def extract_text_from_image(image_path: str, language: str = 'en') -> dict[str, object]:
    reader = easyocr.Reader([language], gpu=False)
    results = reader.readtext(image_path, detail=0, paragraph=True)
    extracted = '\n'.join(results)
    summary = summarize_text(extracted)
    return {'text': extracted, 'summary': summary}


def summarize_text(text: str) -> str:
    if not text:
        return 'No text was detected in the uploaded evidence.'
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    return ' '.join(lines[:6])
