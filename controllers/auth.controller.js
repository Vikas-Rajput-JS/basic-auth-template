const catchAsync = require("../config/catchAsync");
const User = require("../model/user.model");
const authService = require("../services/auth.service")
const speakeasy = require("speakeasy")

const register = catchAsync(async (req, res) => {
    let { email } = req.body;
    let user = await authService.getUserByEmail(email)
    if (user) {
        return res.status(400).send({ message: "Email already exist", status: 400, success: false })
    }
    let newUser = await authService.createUser(req.body)
    return res.status(200).send({
        message: "Registeration Completed",
        status: 200,
        success: true,
        data: newUser
    })
})

const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const user = await authService.loginUserWithEmailAndPassword(email, password)
    const tokens = await authService.createAuthTokens(user)
    res.send({
        message: "Login Successfully",
        data: {
            user, tokens
        },
        success: true
    })
})


const createSeceret = catchAsync(async (req, res) => {
    let { email } = req.body;
    let secret = speakeasy.generateSecret({ length: 20 })
    await User.updateOne({ email }, {
        $set: {
            secret: secret.base32
        }
    })
    return res.status(200).send({
        data: {
            secret: secret.otpauth_url
        },
        success: true,
        status: 200
    })
})


const verifyMFA = catchAsync(async (req, res) => {
    let { email, token } = req.body;
    let user = await User.findOne({ email })
    console.log(user);

    let secret = speakeasy.totp.verify({
        secret: user?.secret,
        encoding: "base32",
        token: token
    })

    return res.status(200).send({

        success: secret,
        status: 200
    })
})

const me = catchAsync(async (req, res) => {
    let { _id, email } = req.user;


    let user = await authService.getUserByEmail(email)
    return res.status(200).send({
        message: "Profile Details fetched successfully",
        status: 200,
        success: true,
        data: user
    })
})


module.exports = {
    register,
    login,
    me,
    createSeceret,
    verifyMFA
}