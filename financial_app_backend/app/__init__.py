from flask import Flask
from flask_cors import CORS
from pymongo import MongoClient
from flask_jwt_extended import JWTManager
import os
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Secret key for JWT
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "super-secret-key")

    # Initialize JWT
    JWTManager(app)

    # Root test route
    @app.route('/')
    def home():
        return "Financial Backend is running!"

    # MongoDB connection
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/financial_db")
    client = MongoClient(MONGO_URI)
    app.db = client.get_database()

    # Import blueprints
    from .routes.users import users_bp
    from .routes.transactions import transactions_bp
    from .routes.forecast import forecast_bp
    from .routes.assistant import assistant_bp
    from .routes.statements import statements_bp

    # Register blueprints
    app.register_blueprint(users_bp, url_prefix='/api/users')
    app.register_blueprint(transactions_bp, url_prefix='/api/transactions')
    app.register_blueprint(forecast_bp, url_prefix='/api/forecast')
    app.register_blueprint(assistant_bp, url_prefix='/api/assistant')
    app.register_blueprint(statements_bp, url_prefix='/api/statements')

    return app
