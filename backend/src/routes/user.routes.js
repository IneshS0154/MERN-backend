import { Router } from 'express';
import { loginUser, logoutUser, regitserUser } from '../controller/user.controller.js'

const router = Router();

router.route('/register').post(regitserUser);
router.route('/login').post(loginUser);
router.route('/logout').post(logoutUser);


export default router;