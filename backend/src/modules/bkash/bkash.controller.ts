import { Request, Response } from "express";
import { db } from "../../db";
import { transaction, user } from "../../db/schema";
import { auth } from "../auth/auth.service";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

const BKASH_BASE_URL = process.env.BKASH_BASE_URL || 'https://tokenized.sandbox.bka.sh/v1.2.0-beta';
const BKASH_USERNAME = process.env.BKASH_USERNAME || '';
const BKASH_PASSWORD = process.env.BKASH_PASSWORD || '';
const BKASH_APP_KEY = process.env.BKASH_APP_KEY || '';
const BKASH_APP_SECRET = process.env.BKASH_APP_SECRET || '';

// Generate Token helper
async function getBkashToken() {
  const response = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/token/grant`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'username': BKASH_USERNAME,
      'password': BKASH_PASSWORD
    },
    body: JSON.stringify({
      app_key: BKASH_APP_KEY,
      app_secret: BKASH_APP_SECRET
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to generate bKash token');
  }
  
  const data = await response.json();
  return data.id_token;
}

export const createPayment = async (req: Request, res: Response) => {
  try {
    const session = await auth.api.getSession({ headers: req.headers as any });
    const currentUserId = session?.user?.id;
    if (!currentUserId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const token = await getBkashToken();
    const invoiceNumber = uuidv4().substring(0, 8).toUpperCase();

    // Create payment in bKash
    const createPaymentResponse = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-APP-Key': BKASH_APP_KEY
      },
      body: JSON.stringify({
        mode: '0011',
        payerReference: currentUserId.substring(0, 10),
        callbackURL: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/api/bkash/callback`,
        amount: amount.toString(),
        currency: 'BDT',
        intent: 'sale',
        merchantInvoiceNumber: invoiceNumber
      })
    });

    const paymentData = await createPaymentResponse.json();

    if (paymentData.statusCode !== '0000') {
      return res.status(400).json({ error: paymentData.statusMessage || 'Payment creation failed' });
    }

    // Save transaction in database
    await db.insert(transaction).values({
      userId: currentUserId,
      paymentID: paymentData.paymentID,
      amount: Number(amount),
      status: 'pending',
      method: 'bkash'
    });

    res.status(200).json({ bkashURL: paymentData.bkashURL });

  } catch (error) {
    console.error('Error creating bkash payment:', error);
    res.status(500).json({ error: 'Failed to create payment' });
  }
};

export const executePayment = async (req: Request, res: Response) => {
  try {
    const paymentID = req.query.paymentID as string;
    const status = req.query.status as string;

    if (!paymentID || !status) {
      return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/wallet?status=error`);
    }

    if (status !== 'success') {
      // User cancelled or failed
      await db.update(transaction)
        .set({ status: 'failed', updatedAt: new Date() })
        .where(eq(transaction.paymentID, paymentID));
      return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/wallet?status=${status}`);
    }

    const token = await getBkashToken();

    // Execute payment in bKash
    const executeResponse = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-APP-Key': BKASH_APP_KEY
      },
      body: JSON.stringify({
        paymentID
      })
    });

    const executeData = await executeResponse.json();

    if (executeData.statusCode !== '0000') {
      await db.update(transaction)
        .set({ status: 'failed', updatedAt: new Date() })
        .where(eq(transaction.paymentID, paymentID));
      return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/wallet?status=failed`);
    }

    // Payment successful, update transaction
    const [updatedTx] = await db.update(transaction)
      .set({ status: 'completed', updatedAt: new Date() })
      .where(eq(transaction.paymentID, paymentID))
      .returning();

    if (updatedTx) {
      // Increase user points (1 Taka = 10 Points)
      const pointsToAdd = updatedTx.amount * 10;
      
      const currentUser = await db.select().from(user).where(eq(user.id, updatedTx.userId)).limit(1);
      if (currentUser && currentUser.length > 0) {
        await db.update(user)
          .set({ points: (currentUser[0].points || 0) + pointsToAdd })
          .where(eq(user.id, updatedTx.userId));
      }
    }

    return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/wallet?status=success`);

  } catch (error) {
    console.error('Error executing bkash payment:', error);
    return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/wallet?status=error`);
  }
};
