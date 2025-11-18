import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Item } from './entities/item.entity';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Item]),
    CacheModule.register({
      ttl: 5, // секунды; запросы с одинаковыми параметрами попадут в кеш
      max: 1000
    })
  ],
  controllers: [ItemsController],
  providers: [ItemsService]
})
export class ItemsModule {}
