import { Router } from 'express';
import { getItems, getItemById, createItem, updateItem, deleteItem } from './item.controller.js';
import { validateItem } from '../middlewares/validation.js';

const router = Router({ mergeParams: true });

router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', validateItem, createItem);
router.put('/:id', validateItem, updateItem);
router.delete('/:id', deleteItem);

export default router;
