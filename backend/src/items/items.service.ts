import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemsService implements OnModuleInit {
  private readonly logger = new Logger(ItemsService.name);
  private readonly MIN_ITEMS = 50000;

  constructor(
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>
  ) {}

  async onModuleInit() {
    await this.ensureSeedData();
  }

  private async ensureSeedData() {
    const count = await this.itemsRepository.count();
    if (count >= this.MIN_ITEMS) {
      this.logger.log(`Seed skipped, already have ${count} items`);
      return;
    }

    const toInsert = this.MIN_ITEMS - count;
    this.logger.log(`Seeding ${toInsert} items...`);

    const batchSize = 5000;
    for (let i = 0; i < toInsert; i += batchSize) {
      const batch: Partial<Item>[] = [];
      const limit = Math.min(batchSize, toInsert - i);

      for (let j = 0; j < limit; j++) {
        const idx = i + j + 1;
        batch.push({
          name: `Item #${idx}`,
          createdAt: new Date()
        });
      }

      await this.itemsRepository
        .createQueryBuilder()
        .insert()
        .into(Item)
        .values(batch)
        .execute();
    }

    this.logger.log('Seeding done');
  }

  async findAll(limit: number, offset: number): Promise<Item[]> {
    return this.itemsRepository.find({
      take: limit,
      skip: offset,
      order: { id: 'ASC' }
    });
  }
}
