
from flask import Flask, request, jsonify

# Create Flask application
app = Flask(__name__)

@app.route("/", methods=["GET"])
def home():
    return "Welcome! Flask Backend is Running Successfully."


# Health check API
@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "Flask backend is running!"
    }), 200


# Student registration API
@app.route("/api/register", methods=["POST"])
def register_student():

    # Receive JSON data from frontend
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "Please provide valid JSON data"
        }), 400

    # Extract student details
    name = data.get("name")
    email = data.get("email")
    course = data.get("course")

    # Validate input
    if not name or not email or not course:
        return jsonify({
            "status": "error",
            "message": "Name, email and course are required"
        }), 400

    # Process registration
    return jsonify({
        "status": "success",
        "message": "Student registered successfully!",
        "student": {
            "name": name,
            "email": email,
            "course": course
        }
    }), 201


# Start Flask development server
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
