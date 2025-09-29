from flask import Blueprint, request, jsonify

assistant_bp = Blueprint('assistant', __name__)

@assistant_bp.route('/', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get("message", "")
    # Dummy AI response
    response = f"You said: {user_message}"
    return jsonify({"response": response})
