from backend.utils.pdf_generator import build_fir_docx, build_fir_pdf


def generate_fir_bundle(payload: dict[str, str]) -> dict[str, bytes]:
    docx_bytes = build_fir_docx(payload)
    pdf_bytes = build_fir_pdf(payload)
    return {'docx': docx_bytes, 'pdf': pdf_bytes}
