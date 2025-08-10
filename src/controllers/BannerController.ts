import { Request, Response, NextFunction } from 'express';
import BannerRepository from '../repositories/BannerRepository';

class BannerController {
  private repository: BannerRepository;

  constructor(repository: BannerRepository) {
    this.repository = repository;
  }

  public async getList(req: Request, res: Response, next: NextFunction) {
    try {
      const items = await this.repository.getList(req);
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  public async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const items = await this.repository.getById(parseInt(id));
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

}

export default BannerController;
