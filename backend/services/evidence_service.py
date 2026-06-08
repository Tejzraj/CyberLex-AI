from backend.ai_modules.ocr_analyzer import extract_text_from_image
from backend.ai_modules.scam_detector import analyze_text


def analyze_evidence(image_path: str, language: str = 'en') -> dict[str, object]:
    ocr_result = extract_text_from_image(image_path, language=language)
    scam_result = analyze_text(ocr_result['text'])
    return {
        'ocr_text': ocr_result['text'],
        'summary': ocr_result['summary'],
        'fraud_score': scam_result['score'],
        'verdict': scam_result['verdict'],
        'highlights': scam_result['highlights'],
    }
