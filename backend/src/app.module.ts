import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import { Item } from './items/entities/item.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USER || 'nestuser',
        password: process.env.DB_PASS || 'nestpass',
        database: process.env.DB_NAME || 'items_db',
        entities: [Item],
        synchronize: true,
        extra: {
          max: 20
        }
      })
    }),
    ItemsModule
  ]
})
export class AppModule {}
