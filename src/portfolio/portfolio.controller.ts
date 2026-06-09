import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Req, HttpException, HttpStatus, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import { GetPortfoliosQueryDto } from './dto/get-portfolios-query.dto';

@Controller('api/portfolio')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  

  @Get()
  async getAllPortfolios(
    @Query() query:GetPortfoliosQueryDto) {
      const sort = query.sort || "newest";
    return await this.portfolioService.getAllPortfolios(sort);
  }




  @Get(':id')
  async getPortfolioById(@Param('id') id: string) {
    return await this.portfolioService.getPortfolioById(id);
  }



  @Post()
  @UsePipes(new ValidationPipe({transform:true}))
  async createPortfolio(
    @Body() createPortfolioDto: CreatePortfolioDto,
    @Req() request:Request) {
    const userRole = (request as any).user?.role;
    if(!userRole){
      throw new HttpException("احراز هویت نشده است",HttpStatus.UNAUTHORIZED);
    }
    return await this.portfolioService.createPortfolio(createPortfolioDto , userRole);
  }



  @Put(':id')
  async updatePortfolio(
    @Param('id') id: string,
    @Body() updatePortfolioDto: UpdatePortfolioDto,
    @Req() request:Request) {
      const userRole = (request as any).user?.role;
      if(!userRole){
        throw new HttpException("احراز هویت نشده است",HttpStatus.UNAUTHORIZED);
      }
    return await this.portfolioService.updatePortfolio(id, updatePortfolioDto , userRole);
  }



  @Delete(':id')
   async deletePortfolio(
    @Param('id') id: string,
    @Req() request:Request) {
      const userRole = (request as any).user?.role;
      if(!userRole){
        throw new HttpException("احراز هویت نشده است",HttpStatus.UNAUTHORIZED);
      }
    return await this.portfolioService.deletePortfolio(id , userRole);
  }
}
