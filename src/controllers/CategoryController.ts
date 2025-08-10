import { Request, Response, NextFunction } from 'express';
import CategoryRepository from '../repositories/CategoryRepository';

class CategoryController {
  private repository: CategoryRepository;

  constructor(repository: CategoryRepository) {
    this.repository = repository;
  }

  public async getTree(req: Request, res: Response, next: NextFunction) {
    try {
      const items = await this.repository.getTree();
      res.json(items);
    } catch (error) {
      next(error);
    }
  }

  public async createOrUpdate(req: Request, res: Response, next: NextFunction) {
  
    try { 
      const item = await this.repository.createOrUpdate(req);
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

  public async delete(req: Request, res: Response, next: NextFunction) {
      
   const {id} = req.params;
    try { 
      const item = await this.repository.delete(parseInt(id));
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  }

}

export default CategoryController;
