    import { IsBoolean, IsDate, IsNumber, IsString } from "class-validator";

export class createUsineDTO {
    @IsString()
    nom: string;
    @IsDate ()
    dateConstruction : Date ;
    @IsBoolean()
    status : boolean ;
    @IsNumber()
    nbrEmployes : number ;
}
