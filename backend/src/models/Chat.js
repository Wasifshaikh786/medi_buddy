const mongoose = require("mongoose");

// Individual Message Schema definition with memory context properties
const MessageSchema = new mongoose.Schema(
  {
    role: { 
      type: String, 
      required: true, 
      enum: ["user", "bot"] 
    },
    text: { 
      type: String, 
      required: true 
    },
    // 🧠 BRAIN POINTERS: State context tracking keys
    contextDisease: { 
      type: String, 
      default: null 
    },
    contextStage: { 
      type: String, 
      default: "STAGE_1" 
    }
  },
  { timestamps: true }
);

// Primary Chat History Log Structure
const ChatSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      default: "New Consultation" 
    },
    messages: [MessageSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chat", ChatSchema);