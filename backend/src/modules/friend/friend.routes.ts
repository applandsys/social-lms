import { Router } from 'express';
import { sendFriendRequest, acceptFriendRequest, rejectFriendRequest, getFriendSuggestions } from './friend.controller';

export const friendRouter = Router();

friendRouter.post('/request', sendFriendRequest);
friendRouter.post('/accept', acceptFriendRequest);
friendRouter.post('/reject', rejectFriendRequest);
friendRouter.get('/suggestions/:userId', getFriendSuggestions);
