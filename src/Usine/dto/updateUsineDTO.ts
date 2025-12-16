    import { IsBoolean, IsDate, IsNumber, IsString } from "class-validator";

export class UpdateUsineDTO {
    @IsString()
    nom: string;
    @IsDate ()
    dateConstruction : Date ;
    @IsBoolean()
    status : boolean ;
    @IsNumber()
    nbrEmployes : number ;
}
