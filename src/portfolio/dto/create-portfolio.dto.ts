// dto/create-portfolio.dto.ts
import { IsNotEmpty, IsString, IsOptional, IsUrl, IsArray, IsBoolean, IsDateString, MinLength, MaxLength } from 'class-validator';

export class CreatePortfolioDto {
  @IsNotEmpty({ message: 'عنوان الزامی است' })
  @IsString()
  @MinLength(3, { message: 'عنوان باید حداقل 3 کاراکتر باشد' })
  @MaxLength(200, { message: 'عنوان نباید بیشتر از 200 کاراکتر باشد' })
  title: string;

  @IsNotEmpty({ message: 'نام مشتری الزامی است' })
  @IsString()
  @MinLength(2, { message: 'نام مشتری باید حداقل 2 کاراکتر باشد' })
  clientName: string;

  @IsOptional()
  @IsUrl({}, { message: 'آدرس پروژه نامعتبر است' })
  projectUrl?: string;

  @IsNotEmpty({ message: 'توضیحات کوتاه الزامی است' })
  @IsString()
  @MinLength(10, { message: 'توضیحات کوتاه باید حداقل 10 کاراکتر باشد' })
  @MaxLength(500, { message: 'توضیحات کوتاه نباید بیشتر از 500 کاراکتر باشد' })
  shortDescription: string;

  @IsNotEmpty({ message: 'توضیحات کامل الزامی است' })
  @IsString()
  @MinLength(50, { message: 'توضیحات کامل باید حداقل 50 کاراکتر باشد' })
  description: string;

  @IsNotEmpty({ message: 'تصویر کاور الزامی است' })
  @IsUrl({}, { message: 'آدرس تصویر کاور نامعتبر است' })
  coverImage: string;

  @IsOptional()
  @IsArray()
  @IsUrl({}, { each: true, message: 'آدرس تصاویر گالری نامعتبر است' })
  gallery?: string[];

  @IsOptional()
  @IsArray()
  technologies?: string[];

  @IsOptional()
  @IsString()
  projectDuration?: string;

  @IsOptional()
  @IsDateString({}, { message: 'تاریخ پروژه نامعتبر است' })
  projectDate?: string;
}
