import prisma from "../../prisma/prismaClient";
import { Request } from 'express';
import { Banner } from '@prisma/client'; 

class BannerRepository{

   async getList(req: Request): Promise<Array<Banner>> {
    return await prisma.banner.findMany({});
  }
    async getById(id: number): Promise<Banner | null>{
        return await prisma.banner.findUnique({
            where: {id}
        });
    }

    async delete(id: number): Promise<Banner>{
        return await prisma.banner.delete({
            where: {id}
        });
    }

    async createOrUpdate(req: Request): Promise<Banner> {
            const { id, title, image } = req.body;
        const data = {
            title: title,
            image: image,
        };

    if (id) {
      //TODO: Добавить поиск по id  и выдавать ошибку если не найден для обновы
      return await prisma.banner.update({
        where: { id },
        data: data,
      });
    } else {
      return await prisma.banner.create({
        data: data
      });
    }
  }

}

export default BannerRepository;