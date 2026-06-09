
import { IsNotEmpty, IsString, IsEmail, Matches, MinLength, MaxLength } from 'class-validator';

export class CreateConsultationRequestDto {
  @IsNotEmpty({ message: 'نام را وارد کنید' })
  @IsString()
  @MinLength(3, { message: 'نام باید حداقل 3 کاراکتر باشد' })
  @MaxLength(100, { message: 'نام نباید بیشتر از 100 کاراکتر باشد' })
  name: string;

  @IsNotEmpty({ message: 'ایمیل را وارد کنید' })
  @IsEmail({}, { message: 'فرمت ایمیل نامعتبر است' })
  email: string;

  @IsNotEmpty({ message: 'شماره تلفن را وارد کنید' })
  @Matches(/^09[0-9]{9}$/, { message: 'شماره تلفن باید با 09 شروع شود و 11 رقم باشد' })
  phone: string;

  @IsNotEmpty({ message: 'پیام را وارد کنید' })
  @IsString()
  @MinLength(10, { message: 'پیام باید حداقل 10 کاراکتر باشد' })
  @MaxLength(1000, { message: 'پیام نباید بیشتر از 1000 کاراکتر باشد' })
  message: string;
}
