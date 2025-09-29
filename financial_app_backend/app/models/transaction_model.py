from pymongo import MongoClient
import os
from datetime import datetime
from bson.objectid import ObjectId

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/financial_db")
client = MongoClient(MONGO_URI)
db = client.get_database()

class Transaction:
    collection = db['transactions']

    @staticmethod
    def create(user_email, type_, category, amount, date, description=""):
        data = {
            "user_email": user_email,
            "type": type_,
            "category": category,
            "amount": amount,
            "date": date,
            "description": description
        }
        return Transaction.collection.insert_one(data)

    @staticmethod
    def get_all(user_email):
        return list(Transaction.collection.find({"user_email": user_email}))

    @staticmethod
    def delete(transaction_id):
        return Transaction.collection.delete_one({"_id": ObjectId(transaction_id)})
