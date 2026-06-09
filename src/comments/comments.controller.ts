import { Controller, Get, Post, Body, Patch, Param, Delete, Put , Req, HttpException, HttpStatus } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Controller('api/comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  

  @Get()
  async getAllComments() {
    return await this.commentsService.getAllComments();
  }



  @Post()
  async createComment(
    @Body() createCommentDto: CreateCommentDto,
    @Req() request:any,) {
      const userId = request.user?.id;

      if(!userId){
        throw new HttpException("لطفا وارد حساب کاربری خود شوید",HttpStatus.UNAUTHORIZED);
      }
    return await this.commentsService.createComment(createCommentDto , userId);
  }


  

  @Put(':id')
  async updateComment(
  @Param("id") id: string,
  @Body() updateCommentDto: UpdateCommentDto ,
  @Req() request:any, ) {
    const userId = request.user?.id;

    if(!userId){
      throw new HttpException("لطفا وارد حساب کاربری خود شوید ", HttpStatus.UNAUTHORIZED);
    }
    return await this.commentsService.updateComment( id, updateCommentDto , userId);
  }
  

 
  @Delete(":id")
  async deleteComment(@Param("id") id: string , @Req() request:Request) {
    const userId = (request as any).user?.id;
    const userRole = (request as any).user?.role;
    if(!userId){
      throw new HttpException("احراز هویت نشده است",HttpStatus.UNAUTHORIZED);
    }
    return await this.commentsService.deleteComment(id , userId , userRole);
  }
}
