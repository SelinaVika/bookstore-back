import { Router } from 'express';
import ProductController from '../controllers/ProductController';
import ProductRepository from '../repositories/ProductRepository';

const router = Router();
const repository = new ProductRepository();
const controller = new ProductController(repository);

router.get('/', (req, res, next) => controller.getItems(req, res, next)); // метод получения товаров по фильтру
router.post('/', (req, res, next) => controller.createOrUpdate(req, res, next));  
router.delete('/:id/', (req, res, next) => controller.deleteItemById(req, res, next));  
router.get('/:id/', (req, res, next) => controller.getItemById(req, res, next));  
router.get('/:id/analogs/', (req, res, next) => controller.createOrUpdate(req, res, next));  

export default router;
