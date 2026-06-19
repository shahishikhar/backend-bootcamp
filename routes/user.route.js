import express from"express"
import{createUser, getParamUser, getUsers} from "../controller/userController.js";
import { loginMiddleware } from "../middlewares/loginmiddleware.js";
import { middleware2 } from "../middlewares/middleware2.js";

export const userRouter = express.Router();

userRouter.get('/',loginMiddleware,middleware2,getUsers);
userRouter.post('/create',createUser)
userRouter.get('/one/:params',getParamUser)
//usrRouter.get(one?query=1)