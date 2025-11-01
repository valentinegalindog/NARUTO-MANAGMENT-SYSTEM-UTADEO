import { IsString, IsIn, IsInt, Min, Max, IsOptional } from 'class-validator';

export class CreateNinjaDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsIn(['Genin', 'Chūnin', 'Jōnin'])
  rango: string;

  @IsInt()
  @Min(0)
  @Max(100)
  ataque: number;

  @IsInt()
  @Min(0)
  @Max(100)
  defensa: number;

  @IsInt()
  @Min(0)
  @Max(100)
  chakra: number;

  @IsInt()
  aldea_id: number;

  @IsOptional()
  @IsInt({ each: true })
  jutsu_ids?: number[];
}