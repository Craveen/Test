import {
  Controller,
  Get,
  Query,
  UseInterceptors
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { GetItemsDto } from './dto/get-items.dto';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('items')
@UseInterceptors(CacheInterceptor) // простое кеширование на уровне эндпоинта
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async getItems(@Query() query: GetItemsDto) {
    const { limit = 100, offset = 0 } = query;
    const items = await this.itemsService.findAll(limit, offset);
    return items;
  }
}
