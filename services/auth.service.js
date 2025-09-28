const moment = require('moment')
const User = require('../model/user.model')
const ApiError = require('../utils/apiError')
const jwt = require("jsonwebtoken")

const getUserByEmail = async (email) => {
    let user = await User.findOne({ email })
    return user
}


const createUser = async (userBody) => {
    let user = await User.create(userBody);
    return user;
}


const loginUserWithEmailAndPassword = async (email, password) => {
    let user = await getUserByEmail(email)
    if (!user) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Incorrect email or password');
    }
    if (!user.isPasswordMatch(password)) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Incorrect email or password');
    }
    return user;
}


const createAuthTokens = async(user)=>{
    const accessTokenExpires  = moment().add(50,process.env.JWT_EXPIRATION_MODE)
    const generateToken    = generateTokens(user?._id,accessTokenExpires,"access")

    const refreshTokenExpires = moment().add(process.env.JWT_REFRESH_EXPIRATION_DAY,"days")
    const refreshToken = generateTokens(user?._id,refreshTokenExpires,"refresh")
    return {
        access:{
            token:generateToken,
            expires:accessTokenExpires.toDate()
        },
        refresh:{
            token:refreshToken,
            expires:refreshTokenExpires.toDate()
        }
    }
}

const generateTokens = (user,expires,type,secret=process.env.JWT_SECRET)=>{
    const payload = {
        sub:user,
        iat:moment().unix(),
        exp:expires.unix(),
        type
    }
    return jwt.sign(payload,secret)
}

module.exports = {
    getUserByEmail,
    createUser,
    loginUserWithEmailAndPassword,
    createAuthTokens
}