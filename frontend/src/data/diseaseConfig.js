const diseaseConfig = {
  headache: {
    doctor: { name: "Dr Yusuf Sir", department: "Neurology", phone: "9XXXXXXXXX" },
    medicines: ["Paracetamol", "Ibuprofen"],
    remedies: ["Rest", "Reduce screen time", "Hydration"]
  },

  migraine: {
    doctor: { name: "Dr Yusuf Sir", department: "Neurology", phone: "9XXXXXXXXX" },
    medicines: ["Sumatriptan", "Paracetamol"],
    remedies: ["Dark room rest", "Cold compress"]
  },

  fever: {
    doctor: { name: "Dr Jyanto Sir", department: "General Medicine", phone: "9XXXXXXXXX" },
    medicines: ["Paracetamol", "ORS"],
    remedies: ["Drink fluids", "Rest", "Cold sponging"]
  },

  viral_fever: {
    doctor: { name: "Dr Jyanto Sir", department: "General Medicine", phone: "9XXXXXXXXX" },
    medicines: ["Paracetamol", "Vitamin C"],
    remedies: ["Hydration", "Proper rest"]
  },

  cold: {
    doctor: { name: "Dr Jyanto Sir", department: "General Medicine", phone: "9XXXXXXXXX" },
    medicines: ["Cetirizine", "Paracetamol"],
    remedies: ["Steam inhalation", "Warm fluids"]
  },

  cough_dry: {
    doctor: { name: "Dr Jyanto Sir", department: "Pulmonology", phone: "9XXXXXXXXX" },
    medicines: ["Dextromethorphan", "Cough lozenges"],
    remedies: ["Warm water", "Honey"]
  },

  cough_wet: {
    doctor: { name: "Dr Jyanto Sir", department: "Pulmonology", phone: "9XXXXXXXXX" },
    medicines: ["Ambroxol", "Guaifenesin"],
    remedies: ["Steam inhalation", "Hydration"]
  },

  sore_throat: {
    doctor: { name: "Dr Jyanto Sir", department: "ENT", phone: "9XXXXXXXXX" },
    medicines: ["Lozenges", "Paracetamol"],
    remedies: ["Salt water gargle", "Warm drinks"]
  },
  

  stomach_pain: {
    doctor: { name: "Dr ABCD", department: "Gastroenterology", phone: "9XXXXXXXXX" },
    medicines: ["Antacid", "Omeprazole"],
    remedies: ["Light food", "Avoid spicy meals", "Rest"]
  },

  acidity: {
    doctor: { name: "Dr ABCD", department: "Gastroenterology", phone: "9XXXXXXXXX" },
    medicines: ["Antacid", "Ranitidine"],
    remedies: ["Avoid oily food", "Eat small meals"]
  },

  diarrhea: {
    doctor: { name: "Dr ABCD", department: "Gastroenterology", phone: "9XXXXXXXXX" },
    medicines: ["ORS", "Zinc tablets"],
    remedies: ["Hydration", "Light diet"]
  },

  constipation: {
    doctor: { name: "Dr ABCD", department: "Gastroenterology", phone: "9XXXXXXXXX" },
    medicines: ["Isabgol", "Lactulose"],
    remedies: ["Fiber-rich food", "Drink water"]
  },

  nausea: {
    doctor: { name: "Dr ABCD", department: "General Medicine", phone: "9XXXXXXXXX" },
    medicines: ["Domperidone"],
    remedies: ["Small meals", "Avoid strong smells"]
  },

  vomiting: {
    doctor: { name: "Dr ABCD", department: "General Medicine", phone: "9XXXXXXXXX" },
    medicines: ["Ondansetron", "ORS"],
    remedies: ["Hydration", "Rest"]
  },

  food_poisoning: {
    doctor: { name: "Dr ABCD", department: "Emergency Medicine", phone: "9XXXXXXXXX" },
    medicines: ["ORS", "Antiemetic"],
    remedies: ["Hydration", "Avoid outside food"]
  },

  skin_rash: {
    doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
    medicines: ["Antihistamine", "Calamine lotion"],
    remedies: ["Keep skin clean", "Avoid scratching"]
  },

  itching: {
    doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
    medicines: ["Cetirizine", "Calamine"],
    remedies: ["Cool compress", "Moisturizer"]
  },

  acne: {
    doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
    medicines: ["Benzoyl peroxide", "Clindamycin gel"],
    remedies: ["Face hygiene", "Avoid oily products"]
  },
  fungal: {
  doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
  medicines: ["Antifungal Cream"],
  remedies: ["Keep skin dry", "Maintain hygiene"]
},

dry_skin: {
  doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
  medicines: ["Moisturizer"],
  remedies: ["Use moisturizer", "Drink enough water"]
},

pigmentation: {
  doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
  medicines: ["Skin Lightening Cream"],
  remedies: ["Use sunscreen", "Avoid excessive sun exposure"]
},

  hair_fall: {
    doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
    medicines: ["Biotin", "Minoxidil"],
    remedies: ["Healthy diet", "Reduce stress"]
  },

  dandruff: {
    doctor: { name: "Dr Sandeep Sir", department: "Dermatology", phone: "9XXXXXXXXX" },
    medicines: ["Ketoconazole shampoo"],
    remedies: ["Hair hygiene"]
  },

  eye_irritation: {
    doctor: { name: "Dr XYZ", department: "Ophthalmology", phone: "9XXXXXXXXX" },
    medicines: ["Lubricating eye drops"],
    remedies: ["Avoid screen strain", "Cold compress"]
  },

  chest_pain: {
  doctor: {
    name: "Dr. Vikram Mehta",
    department: "Cardiology",
    phone: "9876543213"
  },
  medicines: [
    "Aspirin (if prescribed)"
  ],
  remedies: [
    "Avoid heavy activity",
    "Take rest",
    "Consult a cardiologist if symptoms continue"
  ]
},

  eye_pain: {
    doctor: { name: "Dr XYZ", department: "Ophthalmology", phone: "9XXXXXXXXX" },
    medicines: ["Eye drops"],
    remedies: ["Rest eyes"]
  },

  back_pain: {
    doctor: { name: "Dr Ortho", department: "Orthopedics", phone: "9XXXXXXXXX" },
    medicines: ["Paracetamol", "Muscle relaxant"],
    remedies: ["Stretching", "Proper posture"]
  },

  neck_pain: {
    doctor: { name: "Dr Ortho", department: "Orthopedics", phone: "9XXXXXXXXX" },
    medicines: ["Pain reliever"],
    remedies: ["Hot compress", "Posture correction"]
  },

  knee_pain: {
    doctor: { name: "Dr Ortho", department: "Orthopedics", phone: "9XXXXXXXXX" },
    medicines: ["Pain reliever"],
    remedies: ["Rest", "Physiotherapy"]
  },

  muscle_pain: {
    doctor: { name: "Dr Ortho", department: "Orthopedics", phone: "9XXXXXXXXX" },
    medicines: ["Pain reliever"],
    remedies: ["Warm compress", "Rest"]
  },

  anxiety: {
    doctor: { name: "Dr MindCare", department: "Psychiatry", phone: "9XXXXXXXXX" },
    medicines: ["Consult doctor"],
    remedies: ["Breathing exercises", "Meditation"]
  },

  depression: {
    doctor: { name: "Dr MindCare", department: "Psychiatry", phone: "9XXXXXXXXX" },
    medicines: ["Consult psychiatrist"],
    remedies: ["Counseling", "Support system"]
  },

  insomnia: {
    doctor: { name: "Dr MindCare", department: "Psychiatry", phone: "9XXXXXXXXX" },
    medicines: ["Melatonin"],
    remedies: ["Sleep routine", "Reduce screen time"]
  },

  stress: {
    doctor: { name: "Dr MindCare", department: "Psychiatry", phone: "9XXXXXXXXX" },
    medicines: ["Consult doctor"],
    remedies: ["Meditation", "Exercise"]
  },
  skin: {
  doctor: {
    name: "Dr Sandeep Sir",
    department: "Dermatology",
    phone: "9XXXXXXXXX"
  },
  medicines: [
    "Cetirizine",
    "Calamine Lotion",
    "Skin Care Cream"
  ],
  remedies: [
    "Keep skin clean",
    "Avoid random creams",
    "Consult dermatologist if symptoms worsen"
  ]
},

wound: {
  doctor: {
    name: "Dr Sagar Sarnale Sir",
    department: "General Surgery",
    phone: "9XXXXXXXXX"
  },
  medicines: ["Antiseptic Cream", "Pain Reliever"],
  remedies: [
    "Clean the wound with clean water",
    "Apply antiseptic",
    "Keep the wound covered",
    "Consult a doctor if bleeding continues"
  ]
}

  // in this we can add future doctors,medicines,remedies
};

export default diseaseConfig;
