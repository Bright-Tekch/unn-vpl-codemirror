import { Router } from 'express';
import { executeCode } from '../controllers/codeController.js';

const router = Router();
router.post('/execute', executeCode);

export default router;
