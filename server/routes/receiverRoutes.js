const express = require("express");
const router = express.Router();

const {
    createReceiverRequest
} = require("../controllers/ReceiverController");

router.post("/register", createReceiverRequest);

module.exports = router;