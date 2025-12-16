import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { usineController } from './usine.controller';
import { usineEntity } from './usine.entity';
import { usineService } from './usine.service';
import { usineMongoService } from './appoint-mongo/repoMongo.service';

@Module({
  imports: [TypeOrmModule.forFeature([usineEntity])],
  controllers: [usineController],
  providers: [usineService, usineMongoService ],
})
export class usineModule {}