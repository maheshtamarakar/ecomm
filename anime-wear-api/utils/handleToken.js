const jwt = require('jsonwebtoken');

module.exports.generateToken = function(data){
    return jwt.sign(data, process.env.JWT_SECRETE);
}

module.exports.isValidToken = function(token){
    return jwt.verify(token, process.env.JWT_SECRETE)
}

module.exports.decryptToken = function(token){
    return jwt.decode(token);
}