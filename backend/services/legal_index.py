from backend.ai_modules.rag import build_legal_index, query_legal_rag


def refresh_legal_embeddings() -> str:
    build_legal_index()
    return 'Legal retrieval index refreshed successfully.'


def legal_lookup(query: str) -> dict[str, object]:
    return query_legal_rag(query)
