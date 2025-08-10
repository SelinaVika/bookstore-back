import { Router } from 'express';
import BannerController from '../controllers/BannerController';
import BannerRepository from '../repositories/BannerRepository';

const router = Router();
const repository = new BannerRepository();
const controller = new BannerController(repository);

router.get('/', (reg, res, next) => controller.getList(reg, res, next));
router.get('/:id/', (reg, res, next) => controller.getById(reg, res, next));
// router.post('/:id/', (reg, res, next) => controller.update(reg, res, next));
// router.delete('/:id/', (reg, res, next) => controller.delete(reg, res, next));

export default router;