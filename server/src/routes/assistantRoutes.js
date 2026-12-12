import { Router } from 'express';
import pool from '../config/db.js';
import { assistantRateLimit } from '../middleware/assistantRateLimit.js';
import { answerAssistantQuestion, assistantHttpStatus } from '../services/assistantService.js';

const router = Router();
const MAX_RECENT_TURNS = 20;

function logCode(error) {
  const code = error?.code;
  if (typeof code === 'string' && /^[A-Za-z0-9_]{1,32}$/.test(code)) {
    return code;
  }
  return 'unknown';
}

router.post('/assistant', assistantRateLimit, async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ success: false, message: 'Invalid assistant request' });
  }

  if (typeof req.body.question !== 'string' || (req.body.slug != null && typeof req.body.slug !== 'string')) {
    return res.status(400).json({ success: false, message: 'Invalid assistant request' });
  }

  if (req.body.recentTurns != null && !Array.isArray(req.body.recentTurns)) {
    return res.status(400).json({ success: false, message: 'Invalid assistant request' });
  }

  if (Array.isArray(req.body.recentTurns) && req.body.recentTurns.length > MAX_RECENT_TURNS) {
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
    console.error('Assistant request failed:', logCode(error));
    return res.status(500).json({
      success: false,
      message: 'Unable to complete the request',
    });
  }
});

export default router;
