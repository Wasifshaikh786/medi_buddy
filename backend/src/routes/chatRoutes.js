const express = require("express");
const router = express.Router();
const { 
    chatController, 
    getUserChats, 
    getSessionMessages,
    deleteChatSession 
} = require("../controllers/chat.controller");

router.post("/chat", chatController);
router.get("/history", getUserChats);
router.get("/history/:sessionId", getSessionMessages);
router.delete("/history/:sessionId", deleteChatSession); // ➔ Delete operation added

module.exports = router;