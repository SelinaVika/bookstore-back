const { PrismaClient } = require('@prisma/client');

class SeedSingleton {
  prisma;
  isInternalClient;
  static instance: SeedSingleton;
  constructor(prisma: any, isInternalClient: boolean) {
    this.isInternalClient = isInternalClient;
    this.prisma = prisma;
    SeedSingleton.instance = this;
  }

  static getInstance(prisma = null) {
    if (!SeedSingleton.instance) {
      const isInternalClient = !prisma;
      const prismaClient = isInternalClient ? new PrismaClient() : prisma;

      SeedSingleton.instance = new SeedSingleton(
        prismaClient,
        isInternalClient,
      );
    }
    return SeedSingleton.instance;
  }

  async handledDeleteAllTables() {
    try {
      await this.deleteAllTables();
    } catch (error) {
      console.error('Handled delete tables error:', error);
    }
  }

  async handledSeed() {
    try {
      await this.seed();
    } catch (error) {
      console.error('Handled seed error:', error);
    }
  }

  async deleteAllTables() {
    console.log('Deleting tables ...');
    await this.prisma.$transaction([this.prisma.category.deleteMany()]);
    console.log('Tables deleted.');
  }

  async seed() {
    console.log('Start seeding ...');
    console.log('DATABASE_URL:', process.env.DATABASE_URL, '\n');

    await this.deleteAllTables();

    var data = require('../data/json/categories.json');
    if (data) {
      await this.createCategories(data);
    }

    console.log('Seeding finished.');
  }

  async createCategories(categories: Array<any>, parentId = null) {
    for (const category of categories) {
      const { title, slug, children } = category;
      console.log('category', category);

      const newCategory = await this.prisma.category.create({
        data: {
          title,
          slug,
          parentId,
        },
      });
      if (children && children.length > 0) {
        await this.createCategories(children, newCategory.id);
      }
    }
  }

  /**
   * error handling only here
   */
  async run() {
    try {
      await this.seed();
    } catch (error) {
      console.error('Seeding error:', error);
      if (this.isInternalClient) {
        process.exit(1);
      }
    } finally {
      if (this.isInternalClient) {
        await this.prisma.$disconnect();
      }
    }
  }
}

SeedSingleton.getInstance().run();
