import {Router} from 'express';
import { signin, register } from '../controllers/userController';
import multer from 'multer';
import { refreshTokenValidator } from '../utils/refreshToken';

const router = Router();
const upload = multer({dest: 'images/'});

router.post('/signin',signin);
router.post('/refresh_token',refreshTokenValidator);
router.post('/register',upload.single('profile_picture'),register);

export default router;