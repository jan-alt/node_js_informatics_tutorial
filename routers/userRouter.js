const {Router} = require('express');
const { displayLoginPage, loginAuthTrue, registerNewUser, createNewUser } = require('../controller/userController');
const userRouter = Router();

userRouter.get("/login", displayLoginPage)
userRouter.post("/loginAuthTrue", loginAuthTrue)
userRouter.get("/register", registerNewUser)
userRouter.post("/registerNew", createNewUser)

module.exports = userRouter;