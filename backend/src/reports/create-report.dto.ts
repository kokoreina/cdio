import { ArrayMaxSize, ArrayMinSize, IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateReportDto {
  @IsString()
  title!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsInt({ each: true })
  documentIds!: number[];

  @IsOptional()
  @IsString()
  instructions?: string;
}
