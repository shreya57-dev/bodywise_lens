import { Router } from 'express';
import pool from '../config/db.js';
import { answerAssistantQuestion, assistantHttpStatus } from '../services/assistantService.js';

const router = Router();

router.post('/assistant', async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ success: false, message: 'Invalid assistant request' });
  }

  try {
    const result = await answerAssistantQuestion(req.body, { db: pool });
    if (!result.ok) {
      return res.status(assistantHttpStatus(result.status)).json({
        success: false,
        message: result.message,
      });
    }

    return res.json({
      success: true,
      data: result.data,
    });
  } catch (error) {
    console.error('Assistant request failed:', error.code || 'unknown');
    return res.status(500).json({
      success: false,
      message: 'Unable to complete the request',
    });
  }
});

export default router;
