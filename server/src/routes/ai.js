import express from 'express';
import { getRecommendations } from '../controllers/aiController.js';

const router = express.Router();

router.route('/recommendations').get(getRecommendations);

export default router;