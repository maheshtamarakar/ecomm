const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    password: String,
    date: {
        type: Date,
        default: Date.now
    },
})

userSchema.set('toJSON',{
    transform: function(doc, ret){
        delete ret.password
        return ret
    }
} 
)

module.exports = mongoose.model('user', userSchema)