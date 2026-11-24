// src/routes/loot.routes.js
// Routing untuk resource loot (prefix: /api/games/:gameName/loots)

import { Router } from 'express';
import { getLoots, getLootById, createLoot, updateLoot, deleteLoot } from '../controllers/loot.controller.js';
import { validateLoot } from '../middlewares/validation.js';

// mergeParams agar :gameName dari router induk bisa dibaca
const router = Router({ mergeParams: true });

router.get('/', getLoots);
router.get('/:id', getLootById);
router.post('/', validateLoot, createLoot);
router.put('/:id', validateLoot, updateLoot);
router.delete('/:id', deleteLoot);

export default router;
