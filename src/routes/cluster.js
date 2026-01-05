import { Router } from "express";
import {scheduleCluster , scheduledTasks} from '../controllers/cluster.js';

const router = Router();

router.post('/schedule',scheduleCluster);
router.get('/scheduled-tasks',scheduledTasks);

export default router;