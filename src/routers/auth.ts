import express from 'express';
import { list, login, register, removeUser } from '../controllers/apiController.js';

const router = express.Router();

export const ping = router.get('/ping', (req,res) => {
  res.end('ping: {pong}');
});

router.post('/register', register);
router.post('/login', login);
router.get('/list', list);
router.post('/remove', removeUser);

export default router;