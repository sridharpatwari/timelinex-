from flask import Flask, request
from flask_cors import CORS
import os
import sys

# ---------------------------------------
# PATH SETUP
# ---------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)
sys.path.append(PROJECT_ROOT)

from database.db_manager import db
from backend.app_auth import auth_bp
from backend.event_route import event_bp

# ---------------------------------------
# FLASK APP SETUP
# ---------------------------------------
STATIC_PATH = os.path.join(BASE_DIR, "static")
app = Flask(__name__, static_folder=STATIC_PATH, static_url_path="/static")

# Enable full CORS everywhere
CORS(app, resources={r"/*": {"origins": "*"}})

# ---------------------------------------
# INSTANT OPTIONS RESPONSE (Fixes Lag)
# ---------------------------------------
@app.before_request
def fast_options_response():
    if request.method == "OPTIONS":
        response = app.make_default_options_response()
        headers = response.headers

        headers["Access-Control-Allow-Origin"] = "*"
        headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
        headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"

        return response


# ---------------------------------------
# DATABASE CONFIG
# ---------------------------------------
DB_PATH = os.path.join(PROJECT_ROOT, "database", "users.db")
app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{DB_PATH}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

# ---------------------------------------
# REGISTER ROUTES
# ---------------------------------------
app.register_blueprint(auth_bp)
app.register_blueprint(event_bp)

# Create all DB tables
with app.app_context():
    db.create_all()

# ---------------------------------------
# RUN APP
# ---------------------------------------
if __name__ == "__main__":
    print("🚀 Backend running at http://127.0.0.1:5000/")
    app.run(debug=True)
