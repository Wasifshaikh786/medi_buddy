const diseaseFlow = {
  headache: {
    questions: [
      {
        key: "duration",
        question: "How long have you been having the headache?"
      },
      {
        key: "side",
        question: "Is the pain on one side or both sides of the head?"
      },
      {
        key: "pattern",
        question: "Is the headache constant or does it come and go?"
      },
      {
        key: "symptoms",
        question: "Do you feel nausea, dizziness, or sensitivity to light?"
      }
    ]
  },

  migraine: {
    questions: [
      {
        key: "duration",
        question: "How long does the migraine episode last?"
      },
      {
        key: "trigger",
        question: "Do you notice any trigger like stress, food, or lack of sleep?"
      },
      {
        key: "symptoms",
        question: "Do you experience nausea or sensitivity to light/sound?"
      }
    ]
  },

  fever: {
    questions: [
      {
        key: "days",
        question: "Since how many days do you have fever?"
      },
      {
        key: "temperature",
        question: "Is the fever mild or very high?"
      },
      {
        key: "chills",
        question: "Do you have chills or shivering?"
      },
      {
        key: "weakness",
        question: "Do you feel body pain or weakness?"
      }
    ]
  },

  cold: {
    questions: [
      {
        key: "duration",
        question: "Since how many days do you have cold?"
      },
      {
        key: "nasal",
        question: "Do you have blocked or runny nose?"
      },
      {
        key: "sneezing",
        question: "Are you sneezing frequently?"
      }
    ]
  },

  cough_dry: {
    questions: [
      {
        key: "duration",
        question: "How long have you been coughing?"
      },
      {
        key: "night",
        question: "Is the cough worse at night?"
      },
      {
        key: "throat",
        question: "Do you feel throat irritation?"
      }
    ]
  },

  cough_wet: {
    questions: [
      {
        key: "duration",
        question: "Since how many days do you have cough?"
      },
      {
        key: "phlegm",
        question: "Is there mucus or phlegm?"
      },
      {
        key: "color",
        question: "What is the color of phlegm? (clear/yellow/green)"
      }
    ]
  },

  sore_throat: {
    questions: [
      {
        key: "pain",
        question: "Do you have pain while swallowing?"
      },
      {
        key: "voice",
        question: "Has your voice become hoarse?"
      },
      {
        key: "fever",
        question: "Do you also have fever?"
      }
    ]
  },

  stomach_pain: {
    questions: [
      {
        key: "location",
        question: "Where is the pain located in your stomach?"
      },
      {
        key: "timing",
        question: "Does the pain occur after eating or on an empty stomach?"
      },
      {
        key: "vomiting",
        question: "Do you have nausea or vomiting?"
      },
      {
        key: "bowel",
        question: "Any diarrhea or constipation?"
      }
    ]
  },

  acidity: {
    questions: [
      {
        key: "burning",
        question: "Do you feel a burning sensation in the chest?"
      },
      {
        key: "timing",
        question: "Does it worsen after meals or at night?"
      },
      {
        key: "food",
        question: "Do spicy or oily foods trigger it?"
      }
    ]
  },

  diarrhea: {
    questions: [
      {
        key: "frequency",
        question: "How many times a day are you passing loose stools?"
      },
      {
        key: "hydration",
        question: "Are you able to drink fluids properly?"
      },
      {
        key: "fever",
        question: "Do you also have fever?"
      }
    ]
  },

  constipation: {
    questions: [
      {
        key: "days",
        question: "Since how many days are you constipated?"
      },
      {
        key: "pain",
        question: "Do you feel pain during bowel movement?"
      },
      {
        key: "diet",
        question: "Is your diet low in fiber?"
      }
    ]
  },

  skin_rash: {
    questions: [
      {
        key: "area",
        question: "Which part of the body has the rash?"
      },
      {
        key: "itching",
        question: "Is there itching or burning?"
      },
      {
        key: "spread",
        question: "Is the rash spreading?"
      }
    ]
  },

  itching: {
    questions: [
      {
        key: "location",
        question: "Where do you feel itching?"
      },
      {
        key: "timing",
        question: "Is it worse at night?"
      },
      {
        key: "rash",
        question: "Do you see any redness or rash?"
      }
    ]
  },

  acne: {
    questions: [
      {
        key: "severity",
        question: "Is the acne mild or severe?"
      },
      {
        key: "location",
        question: "Is it on face, back, or chest?"
      },
      {
        key: "pain",
        question: "Are the pimples painful?"
      }
    ]
  },

  back_pain: {
    questions: [
      {
        key: "duration",
        question: "Since how long do you have back pain?"
      },
      {
        key: "movement",
        question: "Does the pain increase with movement?"
      },
      {
        key: "injury",
        question: "Any recent injury or heavy lifting?"
      }
    ]
  },

  anxiety: {
    questions: [
      {
        key: "frequency",
        question: "How often do you feel anxious?"
      },
      {
        key: "sleep",
        question: "Does anxiety affect your sleep?"
      },
      {
        key: "palpitation",
        question: "Do you experience palpitations or sweating?"
      }
    ]
  },

  insomnia: {
    questions: [
      {
        key: "sleep_time",
        question: "How many hours do you sleep at night?"
      },
      {
        key: "difficulty",
        question: "Do you have trouble falling asleep or staying asleep?"
      },
      {
        key: "screen",
        question: "Do you use mobile or laptop before sleeping?"
      }
    ]
  },
  skin: {
  questions: [
    {
      key: "symptom",
      question:
        "Which skin problem do you have? Pimples, Rash, Itching, Fungal Infection or Dry Skin?"
    },
    {
      key: "duration",
      question:
        "How long have you had this skin problem?"
    },
    {
      key: "severity",
      question:
        "Is it mild, moderate or severe?"
    }
  ]
},

chest_pain: {
  questions: [
    {
      key: "type",
      question:
        "Is the pain sharp, dull or burning?"
    },
    {
      key: "breathing",
      question:
        "Do you have breathing difficulty?"
    },
    {
      key: "arm",
      question:
        "Does the pain spread to your arm?"
    }
  ]
}
};

export default diseaseFlow;
