from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from ..models.user_model import User
from flask_jwt_extended import create_access_token


users_bp = Blueprint('users', __name__)

# -----------------------------
# Register new user
# -----------------------------
@users_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()  # safer than request.json
    if not data:
        return jsonify({"error": "No input data provided"}), 400

    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not username or not email or not password:
        return jsonify({"error": "username, email, and password are required"}), 400

    if User.find_by_email(email):
        return jsonify({"error": "Email already exists"}), 400

    hashed_password = generate_password_hash(password)
    User.create(username, email, hashed_password)

    return jsonify({"message": "User created successfully"}), 201

# -----------------------------
# Login user
# -----------------------------
@users_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "email and password are required"}), 400

    user = User.find_by_email(email)
    if not user or not check_password_hash(user['password'], password):
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user['_id']))
    return jsonify({"message": "Login successful", "token": token}), 200

