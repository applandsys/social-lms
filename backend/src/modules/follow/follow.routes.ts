import { Router } from 'express';
import { followUser, unfollowUser, getFollowSuggestions, getFollowers } from './follow.controller';

export const followRouter = Router();

followRouter.post('/follow', followUser);
followRouter.post('/unfollow', unfollowUser);
followRouter.get('/suggestions/:userId', getFollowSuggestions);
followRouter.get('/followers/:userId', getFollowers);
