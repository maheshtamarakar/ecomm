const {isValidToken, decryptToken} = require('../utils/handleToken')

function isLoggedIn(req, res, next){
    const token = req.cookies?.token || req.headers["authorization"]?.split(" ")[1];
    if(!token) return res.redirect("/auth/login");
    const isValid = isValidToken(token)
    if(!isValid) return res.redirect("/auth/login");
    req.user = decryptToken(token)
    next()
}

module.exports = isLoggedIn