import { Request } from 'express';
import prisma from '../../prisma/prismaClient';
import { Category } from '@prisma/client';
import { generateRecursiveIncludeQuery, url_slug } from '../utils/utils';

class CategoryRepository {
  async getTree(): Promise<Array<Category>> {
    const baseQuery = {
      children: {
        include: {},
      },
    };
    return await prisma.category.findMany({
      where: {
        parent: {
          id: undefined,
        },
      },
      include: {
        ...generateRecursiveIncludeQuery(baseQuery, 5),
      },
    });
  }

  async createOrUpdate(req: Request): Promise<Category> {
    const { id, title, parentId } = req.body;

    if (id) {
      //TODO: Добавить поиск по id  и выдавать ошибку если не найден для обновы
      return await prisma.category.update({
        where: { id },
        data: {
          title: title,
          slug: url_slug(title),
          ...(parentId && { parentId: parentId }),
        },
      });
    } else {
      return await prisma.category.create({
        title: title,
        slug: url_slug(title),
        ...(parentId && { parentId: parentId }),
      });
    }
  }

  async delete(id: number): Promise<Category> {
    //TODO: Добавить замену родительской категории на корень для дочерних
    await prisma.category.updateMany({
      where: {
        parentId: id,
      },
      data: { parentId: null },
    });

    return await prisma.category.delete({
      where: { id },
    });
  }
}

export default CategoryRepository;
