import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import {usineEntity} from '../usine.entity'

@Injectable()
export class usineMongoService {
    constructor(@InjectRepository(usineEntity) private readonly usineRepo: MongoRepository<usineEntity>){}

 


}