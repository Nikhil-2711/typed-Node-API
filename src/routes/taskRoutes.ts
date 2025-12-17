import { Router } from 'express';
import { getTasks, createTask } from '../controller/taskController';

const router = Router();

router.route('/').get(getTasks).post(createTask);

export default router;