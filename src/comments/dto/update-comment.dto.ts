import { PartialType } from '@nestjs/mapped-types';
import { CreateCommentDto } from './create-comment.dto';
import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
    @IsNotEmpty({ message: 'متن کامنت نمی‌تواند خالی باشد' })
    @IsString({ message: 'متن کامنت باید از نوع متن باشد' })
    @MinLength(3, { message: 'متن کامنت باید حداقل 3 کاراکتر باشد' })
    @MaxLength(500, { message: 'متن کامنت نمی‌تواند بیشتر از 500 کاراکتر باشد' })
    content: string;
}
