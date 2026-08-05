import express from 'express';
import { register } from '../controllers/registerController.js';
import { login } from '../controllers/loginController.js';
import { list } from '../controllers/listController.js';
import { removeUser } from '../controllers/removeController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/list', list);
router.post('/remove', removeUser);

export default router;