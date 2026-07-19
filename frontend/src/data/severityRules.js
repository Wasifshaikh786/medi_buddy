const severityRules = {
  // ================= HEADACHE =================
  headache: (answers) => {
    const duration = answers.duration?.toLowerCase() || "";
    const symptoms = answers.symptoms?.toLowerCase() || "";

    if (
      duration.includes("days") ||
      duration.includes("week") ||
      symptoms.includes("nausea") ||
      symptoms.includes("dizziness") ||
      symptoms.includes("light")
    ) {
      return true; // severe
    }
    return false; // mild
  },

  // ================= MIGRAINE =================
  migraine: (answers) => {
    const symptoms = answers.symptoms?.toLowerCase() || "";
    const duration = answers.duration?.toLowerCase() || "";

    if (
      symptoms.includes("light") ||
      symptoms.includes("sound") ||
      duration.includes("hours")
    ) {
      return true;
    }
    return false;
  },

  // ================= FEVER =================
  fever: (answers) => {
    const temperature = answers.temperature?.toLowerCase() || "";
    const chills = answers.chills?.toLowerCase() || "";
    const weakness = answers.weakness?.toLowerCase() || "";

    if (
      temperature.includes("high") ||
      chills.includes("yes") ||
      weakness.includes("yes")
    ) {
      return true;
    }
    return false;
  },

  // ================= DRY COUGH =================
  cough_dry: (answers) => {
    const duration = answers.duration?.toLowerCase() || "";
    const night = answers.night?.toLowerCase() || "";

    if (
      duration.includes("weeks") ||
      duration.includes("many") ||
      night.includes("yes")
    ) {
      return true;
    }
    return false;
  },

  // ================= WET COUGH =================
  cough_wet: (answers) => {
    const color = answers.color?.toLowerCase() || "";

    if (
      color.includes("yellow") ||
      color.includes("green")
    ) {
      return true;
    }
    return false;
  },

  // ================= STOMACH PAIN =================
  stomach_pain: (answers) => {
    const vomiting = answers.vomiting?.toLowerCase() || "";
    const bowel = answers.bowel?.toLowerCase() || "";

    if (
      vomiting.includes("yes") ||
      bowel.includes("diarrhea") ||
      bowel.includes("blood")
    ) {
      return true;
    }
    return false;
  },

  // ================= ACIDITY =================
  acidity: (answers) => {
    const burning = answers.burning?.toLowerCase() || "";

    if (burning.includes("severe") || burning.includes("daily")) {
      return true;
    }
    return false;
  },

  // ================= DIARRHEA =================
  diarrhea: (answers) => {
    const frequency = answers.frequency?.toLowerCase() || "";
    const hydration = answers.hydration?.toLowerCase() || "";

    if (
      frequency.includes("many") ||
      frequency.includes("more") ||
      hydration.includes("no")
    ) {
      return true;
    }
    return false;
  },

  // ================= SKIN RASH =================
  skin_rash: (answers) => {
    const spread = answers.spread?.toLowerCase() || "";
    const itching = answers.itching?.toLowerCase() || "";

    if (
      spread.includes("yes") ||
      itching.includes("severe")
    ) {
      return true;
    }
    return false;
  },

  // ================= ITCHING =================
  itching: (answers) => {
    const night = answers.timing?.toLowerCase() || "";

    if (night.includes("night")) {
      return true;
    }
    return false;
  },

  // ================= BACK PAIN =================
  back_pain: (answers) => {
    const movement = answers.movement?.toLowerCase() || "";
    const injury = answers.injury?.toLowerCase() || "";

    if (
      movement.includes("yes") ||
      injury.includes("yes")
    ) {
      return true;
    }
    return false;
  },

  // ================= ANXIETY =================
  anxiety: (answers) => {
    const sleep = answers.sleep?.toLowerCase() || "";
    const palpitation = answers.palpitation?.toLowerCase() || "";

    if (
      sleep.includes("yes") ||
      palpitation.includes("yes")
    ) {
      return true;
    }
    return false;
  },

  // ================= INSOMNIA =================
  insomnia: (answers) => {
    const sleepTime = answers.sleep_time?.toLowerCase() || "";

    if (
      sleepTime.includes("less") ||
      sleepTime.includes("2") ||
      sleepTime.includes("3")
    ) {
      return true;
    }
    return false;
  }
};

export default severityRules;
