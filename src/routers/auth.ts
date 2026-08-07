import express from 'express';
import { register } from '../controllers/registerController.js';
import { login } from '../controllers/loginController.js';
import { list } from '../controllers/listController.js';
import { removeUser } from '../controllers/removeController.js';
import { updateController } from '../controllers/updateController.js';
import { ListMiddleware } from '../middlewares/listMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login',login);
router.get('/list',ListMiddleware, list);
router.post('/remove', removeUser);
router.post('/update', updateController);

export default router;