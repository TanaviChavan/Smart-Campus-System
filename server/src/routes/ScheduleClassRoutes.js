import express from 'express';
import verifyToken from "../middleware/verifyToken.js";
import {
  createScheduleClass,
  getAllScheduleClasses,
  getScheduleClassById,
  updateScheduleClass,
  deleteScheduleClass,
} from '../controllers/ScheduleClassController.js';

const scheduleClassRouter = express.Router();

// Routes
scheduleClassRouter.post('/create', verifyToken, createScheduleClass);
scheduleClassRouter.get('/', verifyToken, getAllScheduleClasses);
scheduleClassRouter.get('/:id', verifyToken, getScheduleClassById);
scheduleClassRouter.put('/:id', verifyToken, updateScheduleClass);
scheduleClassRouter.delete('/:id', verifyToken, deleteScheduleClass);

export default scheduleClassRouter;
