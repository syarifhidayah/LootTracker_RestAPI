// src/routes/game.routes.js
// Routing untuk resource game (prefix: /api/games)

import { Router } from 'express';
import { getAllGames, createGame } from '../controllers/game.controller.js';
import { validateGame } from '../middlewares/validation.js';
import lootRoutes from './loot.routes.js';

const router = Router();

router.get('/', getAllGames);
router.post('/', validateGame, createGame);

// Nested routes untuk loot: /api/games/:gameName/loots
router.use('/:gameName/loots', lootRoutes);

export default router;
