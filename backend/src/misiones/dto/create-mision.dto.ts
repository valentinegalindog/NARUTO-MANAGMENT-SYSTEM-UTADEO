import { IsString, IsIn, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateMisionDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsIn(['D', 'C', 'B', 'A', 'S'])
  rango: string;

  @IsNumber()
  @Min(0)
  recompensa: number;

  @IsString()
  @IsIn(['Genin', 'Chūnin', 'Jōnin'])
  requisito_rango: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}