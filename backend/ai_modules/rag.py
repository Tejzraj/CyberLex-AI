from pathlib import Path
from typing import Any

from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import FAISS
from langchain.docstore.document import Document

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
LEGAL_CORPUS_PATH = ROOT_DIR / 'datasets' / 'legal_corpus.txt'
INDEX_PATH = ROOT_DIR / 'backend_rag_index'


def build_legal_index() -> FAISS:
    if INDEX_PATH.exists():
        return FAISS.load_local(INDEX_PATH, HuggingFaceEmbeddings(model_name='sentence-transformers/all-MiniLM-L6-v2'))

    if not LEGAL_CORPUS_PATH.exists():
        raise FileNotFoundError('Legal corpus not found. Add legal text at datasets/legal_corpus.txt')

    raw_text = LEGAL_CORPUS_PATH.read_text(encoding='utf-8')
    docs = [Document(page_content=chunk.strip()) for chunk in raw_text.split('\n\n') if chunk.strip()]
    vector_store = FAISS.from_documents(docs, HuggingFaceEmbeddings(model_name='sentence-transformers/all-MiniLM-L6-v2'))
    vector_store.save_local(INDEX_PATH)
    return vector_store


def query_legal_rag(prompt: str, top_k: int = 4) -> dict[str, Any]:
    index = build_legal_index()
    results = index.similarity_search(prompt, k=top_k)
    source_documents = [{'content': doc.page_content[:1000], 'metadata': doc.metadata or {}} for doc in results]
    return {'prompt': prompt, 'source_documents': source_documents}
