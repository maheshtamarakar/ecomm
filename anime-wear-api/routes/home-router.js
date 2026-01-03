const express = require("express");
const router = express.Router();

// file imports
// const { loginUser } = require("../controllers/auth-controller");
// const { createUser } = require("../controllers/auth-controller");
const isLoggedIn = require('../utils/isLoggedIn')

router.get("/home", isLoggedIn, function(req, res){
    res.send('reached home')
});



module.exports = router;
