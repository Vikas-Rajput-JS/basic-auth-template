const catchAsync = require("../config/catchAsync");
const User = require("../model/user.model");
const authService = require("../services/auth.service")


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

const me = catchAsync(async(req,res)=>{
    let {_id,email} = req.user;


    let user = await authService.getUserByEmail(email)
    return res.status(200).send({
        message:"Profile Details fetched successfully",
        status:200,
        success:true,
        data:user
    })
})


module.exports = {
    register,
    login,
    me
}