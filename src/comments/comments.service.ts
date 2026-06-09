import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import {PrismaService} from "../prisma/prisma.service";
import {Comment} from "@prisma/client";

@Injectable()
export class CommentsService {
  constructor(private prisma:PrismaService){}

  
  //دریافت تمامی کامنت ها
  async getAllComments():Promise<{
    success:boolean;
    message:string;
    comments:Comment[];
  }>{
    try{
      const comments = await this.prisma.comment.findMany({
        orderBy:{createdAt:"desc"},
      })

      if(comments.length===0){
        return{
          success:true,
          message:"کامنتی یافت نشد",
          comments:[],
        }
      }

      return {
        success:true,
        message:"کامنت ها با موفقیت دریافت شدند",
        comments:comments,
      }

    }catch(error){
      console.error("خطا در دریافت کامنت",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در دریافت کامنت ها رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
      }  
    }
  


  //ایجاد کامنت جدید
  async createComment(createCommentDto: CreateCommentDto , userId : string):Promise<{
    success:boolean;
    message:string;
    newComment:Comment;
  }> {

    try{

      if(!createCommentDto.contect || createCommentDto.contect.trim()===""){
        throw new HttpException(
          "متن کامنت نمیتواند خالی باشد",
        HttpStatus.BAD_REQUEST);
      }

      const authorId = parseInt(userId,10);


      if(isNaN(authorId)){
        throw new HttpException(
        "شناسه کاربر معتبر نیست",
        HttpStatus.BAD_REQUEST);
      }
      const newComment = await this.prisma.comment.create({
        data:{contect:createCommentDto.contect , userId:authorId},
      })

      return {
        success:true,
        message:"کامنت جدید با موفقیت ایجاد شد",
        newComment,
      }

    }catch(error){
      console.error("خطا در ایجاد کامنت", error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
      "خطایی در ایجاد کامنت جدید رخ داد",
      HttpStatus.INTERNAL_SERVER_ERROR);
    }
    
  }





  async updateComment(id: string ,updateCommentDto: UpdateCommentDto ,  userId:string ):Promise<{
    success:boolean;
    message:string;
    updatedComment:Comment;
  }> {

    try{

      if(!id || id.trim()===""){
        throw new HttpException("آیدی کامنت معتبر نیست",HttpStatus.BAD_REQUEST);
      }
      const commentId = parseInt(id,10);
      const authorId = parseInt(userId , 10);
      if(isNaN(authorId) || isNaN(commentId)){
        throw new HttpException("فرمت آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      if(!updateCommentDto.content || updateCommentDto.content.trim()===""){
        throw new HttpException("متن کامنت نمیتواند خالی باشد",HttpStatus.BAD_REQUEST);
      }

      const existingComment = await this.prisma.comment.findFirst({
        where:{id:commentId  , userId:authorId}
      })

      if(!existingComment){
        throw new HttpException("کامنت یافت نشد",HttpStatus.NOT_FOUND);
      }

      const updatedComment = await this.prisma.comment.update({
        where:{id:commentId},
        data:{
          content:updateCommentDto.content.trim(),
          updatedAt: new Date(),
        }
      })

      return {
        success:true,
        message:"کامنت با موفقیت آپدیت شد",
        updatedComment,
      }

    }catch(error){
      console.error("خطا در آپدیت کردن کامنت",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در آپدیت کردن کامنت رخ داد", HttpStatus.INTERNAL_SERVER_ERROR);
    }

  }



  //حذف کردن یک کامنت توسط ادمین یا مالک آن کامنت
  async deleteComment(id:string , userId:string  , userRole:string):Promise <{
    success: boolean;
    message: string;
    deletedComment: Comment;
  }> {
    try{

      if(!id || id.trim()==="") {
        throw new HttpException("آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      if(!userId || userId.trim()===""){
        throw new HttpException("یوزر آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      const commentId = parseInt(id , 10);
      const authorId = parseInt(userId, 10);

      if(isNaN(commentId) || isNaN(authorId)){
        throw new HttpException("فرمت آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      const existingComment = await this.prisma.comment.findFirst({
        where:{id:commentId },
      });

      if(!existingComment){
        throw new HttpException("کامنت یافت نشد یا متعلق به شما نیست" , HttpStatus.NOT_FOUND);
      }

      
      const isAdmin = userRole==="admin";
      const isOwner = existingComment.userId===authorId;

      if(!isAdmin && !isOwner){
        throw new HttpException("شما مجاز به حذف این کامنت نیستید",HttpStatus.FORBIDDEN);
      }

      const deletedComment = await this.prisma.comment.delete({
        where:{id:commentId},
      });

      return {
        success:true,
        message:"کامنت با موفقیت حذف شد",
        deletedComment:deletedComment,
      }

    }catch(error){
      console.error("خطا در حذف کامنت",error);

      if (error.code === 'P2025') {
      throw new HttpException(
        "کامنت مورد نظر یافت نشد",
        HttpStatus.NOT_FOUND
      );
    }

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در حذف کامنت رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );

    }
    
  }
}






