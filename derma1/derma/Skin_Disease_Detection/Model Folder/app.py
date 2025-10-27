from flask import Flask, request, jsonify, make_response
import io
from flask_cors import CORS
import numpy as np
from PIL import Image
from keras import models
from keras.optimizers import Adam
from openai import OpenAI
import base64

app = Flask(__name__)
CORS(app)

# -------------------- SKIN CLASSES --------------------
SKIN_CLASSES = {
    0: 'None',
    1: 'Basal Cell Carcinoma',
    2: 'Benign Keratosis',
    3: 'None',
    4: 'Melanoma',
    5: 'Melanocytic Nevi',
    6: 'None'
}

def findMedicine(pred: int) -> str:
    medicines = {
        0: "No medicine required",
        1: "Aldara",
        2: "Prescription Hydrogen Peroxide",
        3: "No medicine required",
        4: "Fluorouracil (5-FU)",
        5: "Ipilimumab (Yervoy)",
        6: "No medicine required"
    }
    return medicines.get(pred, "No medicine required")

model = models.load_model('model.h5', compile=False)
model.compile(
    optimizer=Adam(learning_rate=0.000625),
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# -------------------- IMAGE DETECTION (Upload or Scan) --------------------
@app.route('/detect', methods=['POST'])
def detect():
    try:
        file = None

        # If sent from file input
        if 'file' in request.files:
            file = request.files['file']

        # If sent as base64 from camera
        elif 'image_base64' in request.form:
            image_data = base64.b64decode(request.form['image_base64'])
            file = io.BytesIO(image_data)

        if not file:
            return make_response(jsonify({
                'error': 'No image file or base64 data found'
            }), 400)

        # Load and preprocess image
        imagePil = Image.open(file)
        if imagePil.mode != 'RGB':
            imagePil = imagePil.convert('RGB')

        img = imagePil.resize((224, 224))
        img = np.array(img, dtype=np.float32) / 255.0
        img = img.reshape((1, 224, 224, 3))

        prediction = model.predict(img)
        pred = int(np.argmax(prediction))
        disease = SKIN_CLASSES.get(pred, "Unknown")
        accuracy_val = float(prediction[0][pred]) if prediction is not None else 0.0
        accuracy = round(accuracy_val * 100, 2)

        medicine = findMedicine(pred)

        json_response = {
            "detected": bool(disease != 'None'),
            "disease": disease,
            "accuracy": accuracy if disease != 'None' else 0,
            "medicine": medicine,
        }

        return jsonify(json_response), 200

    except Exception as e:
        app.logger.error(f"Error processing file: {e}")
        return make_response(jsonify({'error': str(e)}), 500)

# -------------------- MAIN --------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)
