import { Router } from "express";

const router = Router();

import clusterRouter from './cluster.js';
router.use('/cluster',clusterRouter); 

export default router;