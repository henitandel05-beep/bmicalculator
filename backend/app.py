from flask import Flask, jsonify, request, render_template
from calculator import calculate_bmi, get_bmi_category
import os


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TEMPLATE_DIR = os.path.join(
    BASE_DIR,
    "frontend",
    "templates"
)

STATIC_DIR = os.path.join(
    BASE_DIR,
    "frontend",
    "static"
)


app = Flask(
    __name__,
    template_folder=TEMPLATE_DIR,
    static_folder=STATIC_DIR
)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/calculate", methods=["POST"])
def calculate():

    data = request.get_json(silent=True) or {}

    weight = data.get("weight")
    height = data.get("height")

    if weight is None or height is None:
        return jsonify({
            "error": "Weight and height are required."
        }), 400

    try:
        weight = float(weight)
        height = float(height)

    except (ValueError, TypeError):

        return jsonify({
            "error": "Weight and height must be numbers."
        }), 400

    if weight <= 0:

        return jsonify({
            "error": "Weight must be greater than zero."
        }), 400

    if height <= 0:

        return jsonify({
            "error": "Height must be greater than zero."
        }), 400

    bmi = calculate_bmi(weight, height)

    category = get_bmi_category(bmi)

    return jsonify({
        "bmi": bmi,
        "category": category,
        "weight": weight,
        "height": height
    })


@app.route("/api/health")
def health():

    return jsonify({
        "status": "ok"
    })


if __name__ == "__main__":
    app.run(debug=True)