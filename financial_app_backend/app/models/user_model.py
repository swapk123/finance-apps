from pymongo import MongoClient
import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/financial_db")
client = MongoClient(MONGO_URI)
db = client.get_database()

class User:
    collection = db['users']

    @staticmethod
    def create(username, email, password):
        user_data = {"username": username, "email": email, "password": password}
        return User.collection.insert_one(user_data)

    @staticmethod
    def find_by_email(email):
        return User.collection.find_one({"email": email})
