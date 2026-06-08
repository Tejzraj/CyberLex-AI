import os
from sqlmodel import create_engine, SQLModel, Session, select

from ..app.config import settings
from ..app.core import get_password_hash
from ..app.models import User, ChatHistory

engine = create_engine(settings.DATABASE_URL, echo=False, connect_args={'check_same_thread': False})
DEFAULT_ADMIN_EMAIL = os.getenv('ADMIN_EMAIL', 'admin@cyberlex.ai')
DEFAULT_ADMIN_PASSWORD = os.getenv('ADMIN_PASSWORD', 'CyberLexAdmin!23')


def create_db_and_tables() -> None:
    SQLModel.metadata.create_all(engine)


def seed_default_admin() -> None:
    with Session(engine) as session:
        admin_user = session.exec(select(User).where(User.email == DEFAULT_ADMIN_EMAIL)).first()
        if not admin_user:
            hashed_password = get_password_hash(DEFAULT_ADMIN_PASSWORD)
            session.add(
                User(
                    email=DEFAULT_ADMIN_EMAIL,
                    full_name='CyberLex Admin',
                    hashed_password=hashed_password,
                    role='admin',
                )
            )
            session.commit()


def get_session() -> Session:
    with Session(engine) as session:
        yield session
