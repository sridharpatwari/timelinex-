# db_manager.py

from flask_sqlalchemy import SQLAlchemy

# Single global DB instance used across the whole project
db = SQLAlchemy()
