import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { usineModule } from './Usine/usine.module';
@Module({
    imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb', // Déclare que c'est MongoDB
      host: 'localhost', // L'adresse de ton serveur MongoDB
      port: 27017, // Le port de MongoDB
      database: 'UsineTest', // Nom de la base de données
      autoLoadEntities: true,
      //useNewUrlParser: true, // Option de MongoDB
      //useUnifiedTopology: true, // Option de MongoDB
      entities: [], // Liste des entités
      synchronize: true, // Synchroniser les entités avec la BD
      }),
      usineModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
