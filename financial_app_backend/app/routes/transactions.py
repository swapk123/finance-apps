from flask import Blueprint, request, jsonify
from ..models.transaction_model import Transaction

transactions_bp = Blueprint('transactions', __name__)

@transactions_bp.route('/', methods=['POST'])
def add_transaction():
    data = request.json
    Transaction.create(
        user_email=data['user_email'],
        type_=data['type'],
        category=data['category'],
        amount=data['amount'],
        date=data['date'],
        description=data.get('description', '')
    )
    return jsonify({"message": "Transaction added"}), 201

@transactions_bp.route('/<user_email>', methods=['GET'])
def get_transactions(user_email):
    transactions = Transaction.get_all(user_email)
    for t in transactions:
        t["_id"] = str(t["_id"])
    return jsonify(transactions), 200
