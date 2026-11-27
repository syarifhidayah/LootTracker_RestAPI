import { Router } from 'express';
import { getAllGames, getGameByName, createGame, deleteGame } from './game.controller.js';
import { validateGame } from '../middlewares/validation.js';
import itemRoute from '../item/item.route.js';

const router = Router();

router.get('/', getAllGames);
router.get('/:gameName', getGameByName);
router.post('/', validateGame, createGame);
router.delete('/:gameName', deleteGame);

router.use('/:gameName/items', itemRoute);

export default router;
