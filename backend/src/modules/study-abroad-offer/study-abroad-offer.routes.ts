import { Router } from 'express';
import { getOffers, createOffer } from './study-abroad-offer.controller';

const router = Router();

router.get('/', getOffers);
router.post('/', createOffer);

export default router;
