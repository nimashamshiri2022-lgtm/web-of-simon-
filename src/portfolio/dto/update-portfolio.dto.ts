// dto/update-portfolio.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePortfolioDto } from './create-portfolio.dto';
import { IsOptional, IsString, IsArray, IsBoolean, IsUrl, IsIn } from 'class-validator';

export class UpdatePortfolioDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  client_name?: string;

  @IsOptional()
  @IsUrl({}, { message: 'آدرس پروژه نامعتبر است' })
  project_url?: string | null;

  @IsOptional()
  @IsString()
  short_description?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsUrl({}, { message: 'آدرس تصویر کاور نامعتبر است' })
  cover_image?: string;

  @IsOptional()
  @IsArray()
  gallery?: string[];

  @IsOptional()
  @IsArray()
  technologies?: string[];

  @IsOptional()
  @IsString()
  project_duration?: string | null;

  @IsOptional()
  @IsString()
  project_date?: string | null;

  @IsOptional()
  @IsString()
  @IsIn(['draft', 'published', 'archived'], { message: 'وضعیت باید یکی از draft, published, archived باشد' })
  status?: string;

  @IsOptional()
  @IsBoolean()
  is_featured?: boolean;
}