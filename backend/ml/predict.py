import sys
import os
import joblib

# ===== Load model safely =====
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "medibuddy_model.pkl")

model = joblib.load(model_path)

# ===== Get input text =====
# Node se jo text aayega wo argv[1] me hoga
if len(sys.argv) < 2:
    print("no_input")
    sys.exit(0)

text = sys.argv[1]

# ===== Predict =====
prediction = model.predict([text])[0]

proba = model.predict_proba([text])[0]
confidence = max(proba)

if confidence < 0.40:
    print("unknown")
else:
    print(prediction)