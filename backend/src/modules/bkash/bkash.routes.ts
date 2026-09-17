import { Router } from 'express';
import { createPayment, executePayment } from './bkash.controller';

const router = Router();

// Endpoint to initiate bKash payment
router.post('/create-payment', createPayment);

// Callback endpoint for bKash after user completes/cancels payment
router.get('/callback', executePayment);

export default router;
