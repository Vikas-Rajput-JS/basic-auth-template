const router = require("express").Router()
const AuthController = require("../controllers/auth.controller")
const validate = require("../utils/validate")
const { register, login } = require("../validation/auth.validation")

router.post("/register",validate(register), AuthController.register)


module.exports = router