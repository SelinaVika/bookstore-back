import { Request } from 'express';
import prisma from '../../prisma/prismaClient';
import { Product } from '@prisma/client';
import { url_slug } from '../utils/utils';
 
class ProductRepository {
  async getItems(req: Request): Promise<Array<Product>> {
    return await prisma.product.findMany({});
  }

  async getItemById(id: number): Promise<Product | null> {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        reviews: true,
      },
    });
  }

  async createOrUpdate(req: Request): Promise<Product> {
    const { id, title, price, categories, description} = req.body;
    const data = {
      title: title,
      slug: url_slug(title),
      price: price,
      description: description,
      ...(categories && { categories: categories }),
    };

    if (id) {
      //TODO: Добавить поиск по id  и выдавать ошибку если не найден для обновы
      return await prisma.product.update({
        where: { id },
        data: data,
      });
    } else {
      return await prisma.product.create({
        data: data
      });
    }
  }

  async delete(id: number): Promise<Product> {
    return await prisma.product.delete({
      where: { id },
    });
  }

  async analogs(id: number): Promise<Array<Product> | null> {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        categories: true,
        // authors: true,
      }
    });
    if(!product){
      return null;
    }
    const categoryIds = product.categories.map(item => item.categoryId);
    // const authorsIds = product.authors.map(item => item.authorId);

    return await prisma.product.findMany({
      where:{
        id:{not: id},
        categories:{
          some: {
            categoryId: {in:categoryIds},
          },
        },
      },
      take: 10,
    });
  }

}

//TODO: Сделать функцию Аналогов

// Update an item
// export const updateItem = (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const id = parseInt(req.params.id, 10);
//     const { name } = req.body;
//     const itemIndex = items.findIndex((i) => i.id === id);
//     if (itemIndex === -1) {
//       res.status(404).json({ message: 'Item not found' });
//       return;
//     }
//     items[itemIndex].name = name;
//     res.json(items[itemIndex]);
//   } catch (error) {
//     next(error);
//   }
// };

//TODO: Добавить метод удаления
// // Delete an item
// export const deleteItem = (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const id = parseInt(req.params.id, 10);
//     const itemIndex = items.findIndex((i) => i.id === id);
//     if (itemIndex === -1) {
//       res.status(404).json({ message: 'Item not found' });
//       return;
//     }
//     const deletedItem = items.splice(itemIndex, 1)[0];
//     res.json(deletedItem);
//   } catch (error) {
//     next(error);
//   }
// };

export default ProductRepository;
