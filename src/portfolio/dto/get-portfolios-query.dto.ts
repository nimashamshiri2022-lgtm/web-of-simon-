
import { IsOptional, IsString, IsIn } from 'class-validator';

export class GetPortfoliosQueryDto {
  @IsOptional()
  @IsString()
  @IsIn(['newest', 'oldest', 'most_viewed', 'order_asc'])
  sort?: string = 'newest';  
}