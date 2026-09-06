import { Request, Response } from 'express';
import { db } from '../../db';
import { studyAbroadOffer } from '../../db/schema';
import { desc } from 'drizzle-orm';

export const getOffers = async (req: Request, res: Response) => {
  try {
    const offers = await db.select().from(studyAbroadOffer).orderBy(desc(studyAbroadOffer.createdAt));
    res.status(200).json(offers);
  } catch (error) {
    console.error('Error fetching study abroad offers:', error);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
};

export const createOffer = async (req: Request, res: Response) => {
  try {
    const newOffer = req.body;
    
    // Validate required fields roughly (in production, use Zod or similar)
    if (!newOffer.countryCode || !newOffer.consultancy || !newOffer.title || !newOffer.description || !newOffer.audience || !newOffer.price || !newOffer.date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const [insertedOffer] = await db.insert(studyAbroadOffer).values({
      countryCode: newOffer.countryCode,
      consultancy: newOffer.consultancy,
      discount: newOffer.discount || null,
      featured: Boolean(newOffer.featured),
      title: newOffer.title,
      description: newOffer.description,
      audience: newOffer.audience,
      originalPrice: newOffer.originalPrice || null,
      price: newOffer.price,
      date: newOffer.date,
      hotDeal: Boolean(newOffer.hotDeal)
    }).returning();

    res.status(201).json(insertedOffer);
  } catch (error) {
    console.error('Error creating study abroad offer:', error);
    res.status(500).json({ error: 'Failed to create offer' });
  }
};
