const bcrypt = require('bcrypt');

module.exports.hashPass = async function(password){
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

module.exports.comparePass = async function(password, encrPass){
    return await bcrypt.compare(password, encrPass)
}