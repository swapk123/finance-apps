from flask import Blueprint, jsonify
import numpy as np
from ..utils.ml_model import forecast_model

forecast_bp = Blueprint('forecast', __name__)

@forecast_bp.route('/', methods=['GET'])
def get_forecast():
    # Example: return dummy forecast data
    predicted = forecast_model()
    return jsonify({"forecast": predicted})
