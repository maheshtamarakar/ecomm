const express = require("express");
const router = express.Router();

// file imports
const { loginUser } = require("../controllers/auth-controller");
const { createUser } = require("../controllers/auth-controller");

router.post("/login", loginUser);

router.post("/create", createUser);


module.exports = router;
