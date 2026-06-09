import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateConsultationRequestDto } from './dto/create-consultation-request.dto';
import { UpdateConsultationRequestDto } from './dto/update-consultation-request.dto';
import {PrismaService} from "../prisma/prisma.service";
import {consultation_request} from "@prisma/client";

@Injectable()
export class ConsultationRequestsService {
  constructor(private prisma:PrismaService){}



  async createConsultationRequest(
  createConsultationRequestDto: CreateConsultationRequestDto):Promise<{
    success:boolean;
    message:string;
    newConsultationRequest:consultation_request;
  }> {
    try{
      const newConsultationRequest = await this.prisma.consultation_request.create({
        data:{name:createConsultationRequestDto.name ,
              email:createConsultationRequestDto.email ,
              phone:createConsultationRequestDto.phone ,
              message:createConsultationRequestDto.message,
              }
      });

      return {
        success:true,
        message:"درخواست مشاوره با موفقیت ایجاد شد",
        newConsultationRequest:newConsultationRequest,
      }

    }catch(error){
      console.error("خطا در ایجاد درخواست مشاوره",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در ایجاد درخواست مشاوره رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }



  async getConsultationRequests():Promise<{
    success:boolean;
    message:string;
    consultationRequests:consultation_request[];
  }> {
    try{

      const consultationRequests = await this.prisma.consultation_request.findMany({
        orderBy:{createdAt:"desc"},
      })

      if(consultationRequests.length===0){
        return {
          success:true,
          message:"درخواست مشاوره ایی وجود ندارد",
          consultationRequests:[],
        }
      }

      return {
        success:true,
        message:"درخواست مشاوره ها با موفقیت دریافت شد",
        consultationRequests:consultationRequests,
      }

    }catch(error){
      console.error("خطا در دریافت درخواست مشاوره ها رخ داد",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در دریافت درخواست مشاوره ها رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }



  async getConsultationRequestById(id: string):Promise<{
    success:boolean;
    message:string;
    consultationRequest:consultation_request;
  }> {

    try{

      if(!id || id.trim()===""){
        throw new HttpException("آیدی را صحیح وارد کنید",HttpStatus.BAD_REQUEST);
      }

      const consultationRequestId = parseInt(id , 10);
      if(isNaN(consultationRequestId)){
        throw new HttpException("آیدی نامعتبر است", HttpStatus.BAD_REQUEST);
      }

      const consultationRequest = await this.prisma.consultation_request.findUnique({
        where:{id:consultationRequestId},
      })

      if(!consultationRequest){
        throw new HttpException("درخواست مشاوره یافت نشد",HttpStatus.NOT_FOUND);
      }

      return {
        success:true,
        message:"درخواست مشاوره با موفقیت دریافت شد",
        consultationRequest:consultationRequest,
      }


    }catch(error){
      console.error("خطا در دریافت درخواست مشاوره",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در دریافت درخواست مشاوره رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

 

  async deleteConsultationRequest(id: string , userId:string , userRole:string):Promise<{
    success:boolean;
    message:string;
    deleteConsultationRequest:consultation_request;
  }> {

    try{

      if(!id || id.trim()===""){
        throw new HttpException("آیدی معتبر نیست",HttpStatus.BAD_REQUEST);
      }


      const consultationRequestId = parseInt(id , 10);
      const authorId = parseInt(userId , 10);

      if(isNaN(consultationRequestId) || isNaN(authorId)){
        throw new HttpException("آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      const existingConsultationRequest = await this.prisma.consultation_request.findUnique({
        where:{id:consultationRequestId}
      })

      if(!existingConsultationRequest){
        throw new HttpException("درخواست مشاوره یافت نشد",HttpStatus.NOT_FOUND);
      }

      const isAdmin = userRole === "admin";
      const isOwner = existingConsultationRequest.userId===authorId;

      if(!isAdmin && !isOwner){
        throw new HttpException("شما مجاز به حذف این درخواست مشاوره ندارید" , HttpStatus.FORBIDDEN);
      }

      const deleteConsultationRequest = await this.prisma.consultation_request.delete({
        where:{id:consultationRequestId }
      })

      return {
        success:true,
        message:"درخواست مشاوره با موفقیت حذف گردید",
        deleteConsultationRequest:deleteConsultationRequest,
      }


    }catch(error){
      console.error("خطا در حذف درخواست مشاوره",error);

      if( error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در حذف درخواست مشاوره رخ داد",HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

}
