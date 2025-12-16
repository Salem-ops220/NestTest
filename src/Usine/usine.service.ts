import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { usineEntity } from './usine.entity';

@Injectable()
export class usineService {
  constructor(
    @InjectRepository(usineEntity)
    private readonly usineRepo: MongoRepository<usineEntity>,
  ) { }

  // CREATE
  async create(
    nom: string,
    dateConstruction: Date,
    status = true,
    nbrEmployes = 1,
  ): Promise<usineEntity> {
    const usine = this.usineRepo.create({
      nom,
      dateConstruction,
      status,
      nbrEmployes,
    });

    return await this.usineRepo.save(usine);
  }

  // GET ALL
  async getAllUsines(): Promise<usineEntity[]> {
    return await this.usineRepo.find();
  }

  // GET ONE BY ID
  async findOne(id: string): Promise<usineEntity | null> {
    if (!ObjectId.isValid(id)) return null;

    console.log(`Finding usine with ID: ${id}`);
    const objectId = new ObjectId(id);
    const result = await this.usineRepo.findOne({ where: { _id: objectId } });
    console.log(`Found result:`, result);
    return result;
  }



  // UPDATE BY ID
  async update(
    id: string,
    nom: string,
    dateConstruction: Date,
    status: boolean,
    nbrEmployes: number,
  ): Promise<usineEntity | null> {
    if (!ObjectId.isValid(id)) {
      return null;
    }

    const usine = await this.usineRepo.findOne({
      where: { _id: new ObjectId(id) },
    });

    if (!usine) {
      return null;
    }

    usine.nom = nom;
    usine.dateConstruction = dateConstruction;
    usine.status = status;
    usine.nbrEmployes = nbrEmployes;

    return await this.usineRepo.save(usine);
  }

  // DELETE BY ID
  async delete(id: string): Promise<string | null> {
    if (!ObjectId.isValid(id)) {
      return null;
    }

    await this.usineRepo.delete(new ObjectId(id) as any);

    return 'success';
  }
}
