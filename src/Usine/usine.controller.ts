import { usineService } from "./usine.service"
import { Body, ClassSerializerInterceptor, Controller, Delete, Get, NotFoundException, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import {usineMongoService } from './appoint-mongo/repoMongo.service';
import { createUsineDTO } from "./dto/createUsineDTO";
import { UpdateUsineDTO } from "./dto/updateUsineDTO";

@Controller('usine')
export class usineController {

  constructor(private readonly usineService: usineService) {}

  @Post()
  create(@Body() body: createUsineDTO) {
    return this.usineService.create(
      body.nom,
      body.dateConstruction,
      body.status,
      body.nbrEmployes
    );
  }

  @Get('all')
  getAll() {
    return this.usineService.getAllUsines();
  }

  @Get(':id')
  async getUsine(@Param('id') id: string) {
    const usine = await this.usineService.findOne(id);
    if (!usine) {
      throw new NotFoundException("L'usine n'existe pas");
    }
    return usine;
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: UpdateUsineDTO) {
    const usine = await this.usineService.update(
      id,
      body.nom,
      body.dateConstruction,
      body.status,
      body.nbrEmployes
    );
    if (!usine) {
      throw new NotFoundException("L'usine n'existe pas");
    }
    return usine;
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const result = await this.usineService.delete(id);
    if (!result) {
      throw new NotFoundException("L'usine n'existe pas");
    }
    return { message: result };
  }
}







