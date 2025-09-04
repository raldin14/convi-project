import {Router} from 'express';

// import multer from 'multer';
import { delete_property, getTotalProperties, getTotalRentThisMonth, get_Properties, get_property, post_property, put_property, searchPropertiesByText } from '../controllers/propertyController';
import upload from '../middleware/uploads';

const router = Router();
// const upload = multer({dest: 'assests/images/'});

router.get('/',get_Properties);
router.post('/',upload.single('cover_picture'),post_property);
router.get('/search', searchPropertiesByText);
router.get('/total-properties',getTotalProperties);
router.get('/rent-colleted',getTotalRentThisMonth)
router.get('/:property_id',get_property);
router.put('/:property_id',upload.single('cover_picture'),put_property);
router.delete('/:property_id',delete_property);

export default router;