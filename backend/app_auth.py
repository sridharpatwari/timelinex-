from flask import Blueprint, request, jsonify
from database.db_manager import db
from database.models import User
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")

# ------------------------------------------------------
# EMAIL SIGNUP
# ------------------------------------------------------
@auth_bp.route("/signup", methods=["POST"])
def signup_user():
    data = request.json

    first_name = data.get("first_name")
    last_name = data.get("last_name")
    email = data.get("email")
    password = data.get("password")

    if not all([first_name, last_name, email, password]):
        return jsonify({"error": "All fields required"}), 400

    # Check duplicate email
    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already exists"}), 400

    # Hash password
    hashed_password = generate_password_hash(password)

    new_user = User(
        first_name=first_name,
        last_name=last_name,
        email=email,
        password=hashed_password,
        streak=0,
        total_points=0,
        auth_method="email",
        profile_pic=None,
        last_streak_update=None
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "Signup successful"}), 201


# ------------------------------------------------------
# EMAIL LOGIN
# ------------------------------------------------------
@auth_bp.route("/login", methods=["POST"])
def login_user():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    if not check_password_hash(user.password, password):
        return jsonify({"error": "Incorrect password"}), 401

    # 🔥 UPDATE STREAK ON LOGIN
    now = datetime.utcnow()

    if user.last_streak_update is None:
        user.streak = 1
        user.last_streak_update = now

    else:
        diff = now - user.last_streak_update

        if diff >= timedelta(hours=48):
            user.streak = 1
            user.last_streak_update = now

        elif diff >= timedelta(hours=24):
            user.streak += 1
            user.last_streak_update = now

    db.session.commit()

    return jsonify({
        "message": "Login successful",
        "first_name": user.first_name,
        "email": user.email,
        "streak": user.streak,
        "profile_pic": user.profile_pic
    }), 200


# ------------------------------------------------------
# GOOGLE SIGNUP / LOGIN (AUTO-HANDLED)
# ------------------------------------------------------
@auth_bp.route("/google-signup", methods=["POST"])
def google_signup():
    data = request.json

    first_name = data.get("first_name")
    last_name = data.get("last_name")
    email = data.get("email")
    password = data.get("password")   # auto-generated from frontend
    profile_pic = data.get("profile_pic")

    if not email:
        return jsonify({"error": "Email required"}), 400

    # If user exists → treat as login
    user = User.query.filter_by(email=email).first()
    
    if user:
        return jsonify({"message": "Signup successful", "alreadyExists": True}), 200

    # Hash password
    hashed_password = generate_password_hash(password)

    # Create new google user
    new_user = User(
        first_name=first_name,
        last_name=last_name,
        email=email,
        password=hashed_password,
        streak=0,
        total_points=0,
        auth_method="google",
        profile_pic=profile_pic,
        last_streak_update=None
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "Signup successful"}), 201


# ------------------------------------------------------
# GET USER PROFILE
# ------------------------------------------------------
@auth_bp.route("/user/<email>", methods=["GET"])
def get_user(email):
    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
        "streak": user.streak,
        "total_points": user.total_points,
        "profile_pic": user.profile_pic,
        "auth_method": user.auth_method
    }), 200


# ------------------------------------------------------
# UPDATE PROFILE
# ------------------------------------------------------
@auth_bp.route("/user/update", methods=["PUT"])
def update_profile():
    data = request.json

    old_email = data.get("old_email")
    user = User.query.filter_by(email=old_email).first()

    if not user:
        return jsonify({"error": "User not found"}), 404

    user.first_name = data.get("first_name", user.first_name)
    user.last_name = data.get("last_name", user.last_name)
    user.email = data.get("email", user.email)
    user.profile_pic = data.get("profile_pic", user.profile_pic)

    db.session.commit()

    return jsonify({"message": "Profile updated"}), 200


# ------------------------------------------------------
# UPDATE STREAK
# ------------------------------------------------------
@auth_bp.route("/user/streak", methods=["PUT"])
def update_streak():
    data = request.json
    email = data.get("email")

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    now = datetime.utcnow()

    # 🟢 First-ever streak
    if user.last_streak_update is None:
        user.streak = 1
        user.last_streak_update = now
        db.session.commit()
        return jsonify({"streak": user.streak}), 200

    diff = now - user.last_streak_update

    # 🔴 Streak broken (missed a day)
    if diff >= timedelta(hours=48):
        user.streak = 1
        user.last_streak_update = now

    # 🔥 Valid daily streak continuation
    elif diff >= timedelta(hours=24):
        user.streak += 1
        user.last_streak_update = now

    # 🟡 Less than 24h → do nothing
    else:
        pass

    db.session.commit()

    return jsonify({"streak": user.streak}), 200
