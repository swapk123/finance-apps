from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os

statements_bp = Blueprint('statements', __name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@statements_bp.route('/upload/', methods=['POST'])
def upload_statement():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    file = request.files['file']
    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)
    # TODO: parse PDF and extract transactions
    return jsonify({"message": "File uploaded", "filename": filename})
