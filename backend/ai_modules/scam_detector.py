import re
from typing import List

SUSPICIOUS_KEYWORDS = [
    'urgent', 'click here', 'verify', 'password', 'bank account', 'transfer', 'prize', 'lottery', 'risk-free', 'loan', 'offer expires', 'scam', 'fraud', 'pay now', 'security alert'
]

PHISHING_PATTERNS = [
    r'https?://[^\s]*@',
    r'https?://[^\s]*\.(exe|zip|scr|bat|cmd|js)',
    r'https?://[^\s]*//[^\s]*',
]


def analyze_text(text: str, url: str | None = None) -> dict[str, object]:
    normalized = text.lower()
    hits: List[str] = []
    for keyword in SUSPICIOUS_KEYWORDS:
        if keyword in normalized:
            hits.append(keyword)

    for pattern in PHISHING_PATTERNS:
        if re.search(pattern, text, re.IGNORECASE):
            hits.append(f'pattern:{pattern}')

    score = min(0.99, max(0.05, len(hits) * 0.15 + (0.2 if url else 0)))
    verdict = 'High risk' if score >= 0.55 else 'Medium risk' if score >= 0.3 else 'Low risk'
    return {'score': round(score, 2), 'verdict': verdict, 'highlights': hits or ['No strong phishing indicator detected']}
