const express = require("express");
const router = express.Router();
const { verifyToken, onlyAdmin } = require("../middlewares/authMiddleware");
const { createMessage, getMessages } = require("../controllers/messageController");

router.post("/", createMessage);
router.get("/", verifyToken, onlyAdmin, getMessages);

module.exports = router;