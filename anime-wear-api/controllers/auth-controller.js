
// const bcrypt = require('bcrypt')
// const jwt = require('jsonwebtoken')
const {comparePass, hashPass} = require('../utils/handleBcrypt');
const {generateToken} = require('../utils/handleToken');

const userModel = require('../models/user-model');

module.exports.loginUser = async function(req, res){
    try{
    const {email, password } = req.body;
    const user = await userModel.findOne({email})
    
    if(!user) {
        return res.status(401).json({
            success: false,
            message: 'email or password is wrong!'
        })
    }
    const isValid = await comparePass(password, user.password)    
    if(!isValid){
        return res.status(401).json({
            success: false,
            message: 'email or password is wrong!'
        })
        
    }
    const data = {
        email, _id: user._id
    }
    const token = await generateToken(data)
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: 'strict'
    })
    res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
            _id: user.id,
            email: user.email,
            name: user.name
        }
    })
    }catch(err){
        console.log(err.message)
        res.status(500).json({
            success: false,
            message: 'Sowething went wrong. Please try again later.'
        })
    }

}
module.exports.createUser = async function(req, res){
    try{
    const {name, email, password} = req.body
    const hashedPass = await hashPass(password)
    const createdUser = await userModel.create({
                name,
                email,
                password: hashedPass
            })
         
    const data = {
        email, _id: createdUser._id
    }   
    const token = await generateToken(data)
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV,
        sameSite: 'strict'
    })
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: {
            _id: createdUser._id,
            name: createdUser.name,
            email: createdUser.email
        }
    })
    }catch(err){
        console.log(err.message)
        res.status(500).json({
            success: false,
            message: 'Something went wrong. Please try again later'
        })
    }
}