var express = require('express');
const AuthRouter = require("./auth.route")
var router = express.Router();

router.use("/auth",AuthRouter)

module.exports = router;
