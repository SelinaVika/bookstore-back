import { Request, Response, NextFunction } from 'express';
import ProductRepository from '../repositories/ProductRepository';

class ProductController {
  private repository: ProductRepository;

  constructor(repository: ProductRepository) {
    this.repository = repository;
  }

  async getItems(req: Request, res: Response, next: NextFunction) {
    try {
      const items = await this.repository.getItems(req);
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  async createOrUpdate(req: Request, res: Response, next: NextFunction) {
    try {
      const item = this.repository.createOrUpdate(req);
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  async getItemById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const item = this.repository.getItemById(id);

      if (!item) {
        res.status(404).json({ message: 'Item not found' });
        return;
      }
      res.json(item);
    } catch (error) {
      next(error);
    }
  }

   async deleteItemById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id, 10);
      const item = this.repository.delete(id);

      if (!item) {
        res.status(404).json({ message: 'Item not found' });
        return;
      }
      res.json(item);
    } catch (error) {
      next(error);
    }
  }

  async getAnalogsById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const items = await this.repository.analogs(parseInt(id));
      res.json(items);
    } catch (error) {
      next(error);
    }
  }
}
export default ProductController;
