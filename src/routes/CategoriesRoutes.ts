import { Router } from 'express';
import CategoryController from '../controllers/CategoryController';
import CategoryRepository from '../repositories/CategoryRepository';

const router = Router();
const repository = new CategoryRepository();
const controller = new CategoryController(repository);

router.get('/', (reg, res, next) => controller.getTree(reg, res, next));
router.post('/', (reg, res, next) => controller.createOrUpdate(reg, res, next));
router.delete('/:id/', (reg, res, next) => controller.delete(reg, res, next));

export default router;
