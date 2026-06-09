import { Controller, Get, Post, Body, Patch, Param, Delete, Req, HttpException, HttpStatus, UsePipes, ValidationPipe } from '@nestjs/common';
import { ConsultationRequestsService } from './consultation-requests.service';
import { CreateConsultationRequestDto } from './dto/create-consultation-request.dto';
import { UpdateConsultationRequestDto } from './dto/update-consultation-request.dto';

@Controller('api/consultation-requests')
export class ConsultationRequestsController {
  constructor(private readonly consultationRequestsService: ConsultationRequestsService) {}

  @Post()
  @UsePipes(new ValidationPipe({ transform: true }))
  async createConsultationRequest(@Body() createConsultationRequestDto: CreateConsultationRequestDto) {
    return await this.consultationRequestsService.createConsultationRequest(createConsultationRequestDto);
  }




  @Get()
  async getConsultationRequests() {
    return await this.consultationRequestsService.getConsultationRequests();
  }





  @Get(':id')
  async getConsultationRequestById(@Param('id') id: string) {
    return await this.consultationRequestsService.getConsultationRequestById(id);
  }

  


  @Delete(':id')
  async deleteConsultationRequest(
    @Param('id') id: string,
    @Req() request:Request) {

      const userId = (request as any).user?.id;
      const userRole = (request as any).user?.role;
      if(!userId){
        throw new HttpException("لطفا وارد حساب کاربری خود بشوید ",HttpStatus.UNAUTHORIZED);
      }
    return await this.consultationRequestsService.deleteConsultationRequest(id , userId , userRole);
  }
}
