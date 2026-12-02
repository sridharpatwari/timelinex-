# models.py

from database.db_manager import db
from datetime import datetime

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    first_name = db.Column(db.String(120), nullable=False)
    last_name  = db.Column(db.String(120), nullable=False)
    email      = db.Column(db.String(120), unique=True, nullable=False)
    password   = db.Column(db.String(255), nullable=False)

    # New fields required for Google Auth
    profile_pic = db.Column(db.String(500), nullable=True)     # store Google photoURL
    auth_method = db.Column(db.String(20), default="email")    # "email" or "google"

    streak = db.Column(db.Integer, default=0)
    total_points = db.Column(db.Integer, default=0)

    last_streak_update = db.Column(db.DateTime, nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)
