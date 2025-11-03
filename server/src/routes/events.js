import express from 'express';
import {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getMyEvents,
  getFeaturedEvents
} from '../controllers/eventController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateEvent } from '../middleware/validation.js';

const router = express.Router();

router.route('/')
  .get(getEvents)
  .post(authenticate, authorize('organizer', 'admin'), validateEvent, createEvent);

router.route('/featured').get(getFeaturedEvents);
router.route('/my-events').get(authenticate, getMyEvents);

router.route('/:id')
  .get(getEvent)
  .put(authenticate, validateEvent, updateEvent)
  .delete(authenticate, deleteEvent);

export default router;