const router = require("express").Router()
const AuthController = require("../controllers/auth.controller")
const passport = require("../middleware/auth")
const auth = require("../middleware/auth")
const validate = require("../utils/validate")
const { register, login } = require("../validation/auth.validation")

router.post("/register",validate(register), AuthController.register)

router.post("/login",validate(login),AuthController.login)

router.get("/me",auth(),AuthController.me)

router.post("/mfa-token",AuthController.createSeceret)

router.post("/mfa-verify",AuthController.verifyMFA)

module.exports = router