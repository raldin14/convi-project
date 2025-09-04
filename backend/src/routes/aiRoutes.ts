import express from 'express';
import { getRentEstimate, getSimilarProperties } from '../controllers/aiController';

const router = express.Router();

router.post('/rent-estimate', getRentEstimate);
router.post('/similar-properties', getSimilarProperties);

export default router;
