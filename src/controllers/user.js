const { User } = require("../models/user");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");
const register = async (req, res, next) => {
    const saltRounds = 10;
    try {
        const {name, email, password} = req.body;
        if(!name.trim() || !email.trim() || !password.trim())
            return next({status: 400, message: "All fiels are required"})
        const isUser = await User.findOne({email});
        if(isUser)
            return next({status: 400, message: "User already exists"});
       const hash = await  bcrypt.hash(password, saltRounds);
       const user = await User.insertOne({name, email, password: hash});
       return res.status(201).json({message: "Account created successfully"})
    } catch (error) {
        next(true)
    }
}

const login = async (req, res, next) => {
    try {
        const {email, password} = req.body;
        console.log("req is coming here")
        if(!email.trim() || !password.trim())
            return next({status: 400, message: "All fiels are required"});
        const user = await User.findOne({email});
        if(!user)
            return next({status: 400, message: "User does not exists"});
       const matched = await  bcrypt.compare(password, user.password);
       console.log(matched)
       if(!matched)
        return next({status: 400, message: "Invalid credentials"});
       
       const token = await jwt.sign({
        data: {userId: user._id}
        }, process.env.JWT_SECRET, { expiresIn: 60 * 60 });
        console.log(token)
        return res.status(200).json({token, message: "logged in successfully"})

    } catch (error) {
        console.log(error)
        next(true)
    }
}

const getProfile = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization']?.replace("Bearer ");
        const decoded = await jwt.verify(authHeader, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select("name");
        if(!user)
            return next({status: 400, message: "User not found"});
        return res.status(200).json({data: user, message:  "Data found successfully"})
    } catch (error) {
        next({status: 401, message: "Unauthorized access"})
    }
    
}

module.exports = {register, login, getProfile}