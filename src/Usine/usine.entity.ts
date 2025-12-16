import { ObjectId } from 'mongodb';
import { Column, CreateDateColumn, Entity, ObjectIdColumn, BeforeInsert, AfterInsert } from 'typeorm';

@Entity('usine')
export class usineEntity{
  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  nom: string;

  @Column()
  dateConstruction: Date;


  @Column()
  status : boolean ;

  @Column() 
  nbrEmployes : number ;

  @BeforeInsert()
  incrementNbrEmployes() {
    this.nbrEmployes = (this.nbrEmployes ?? 0) + 10;
  }
  
}
