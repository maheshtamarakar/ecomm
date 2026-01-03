const mongoose = require('mongoose')

mongoose.connect(`mongodb://localhost:27017/${process.env.DB_NAME}`)
.then(function(){
    console.log('DB connected!');
    
}).catch(function(err){
    console.log(err);
    
})

module.exports = mongoose.connection;