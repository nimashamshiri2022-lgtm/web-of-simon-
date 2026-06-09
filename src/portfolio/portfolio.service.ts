import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import {PrismaService} from "../prisma/prisma.service";
import {Portfolio , PortfolioStatus} from "@prisma/client";




@Injectable()
export class PortfolioService {
    constructor(private prisma:PrismaService){}
  

  async getAllPortfolios(sort:string = "newest"):Promise<{
    success:boolean;
    message:string;
    portfolios:Portfolio[];
  }> {
    try{

      let orderBy : any = {};

      switch(sort){
        case"newest":
        orderBy={createdAt:"desc"};
        break;
        case "oldest":
          orderBy={createdAt:"asc"};
          break;
        case 'most_viewed':
          orderBy = { viewCount: 'desc' };
          break;
        case 'order_asc':
          orderBy = { order: 'asc' };  
          break;  
        default:
          orderBy = { createdAt: 'desc' };    
      }

      const portfolios = await this.prisma.portfolio.findMany({
        orderBy,
      })

      if(portfolios.length===0){
        return {
          success:true,
          message:"نمونه کاری یافت نشد",
          portfolios:[],
        }
      }


      const formattedPortfolio = portfolios.map(portfolio => ({
        id:portfolio.id,
        title: portfolio.title,
        client_name: portfolio.clientName,        
        project_url: portfolio.projectUrl,
        cover_image: portfolio.coverImage,
        gallery: portfolio.gallery,
        status: portfolio.status.toLowerCase(),    
        is_featured: portfolio.isFeatured,
        view_count: portfolio.viewCount,

      }))


      return {
        success:true,
        message:"نمونه کار ها با موفقیت دریافت شد",
        portfolios:formattedPortfolio,
      }

    }catch(error){
      console.error("خطا در دریافت نمونه کار ها",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در دریافت نمونه کار ها رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }



  async incrementViewCount(id:string):Promise<void>{
    await this.prisma.portfolio.update({
      where:{id},
      data:{viewCount:{increment:1}}
    })
  }


  async getPortfolioById(id: string):Promise<{
    success:boolean;
    message:string;
    portfolio:Portfolio;
  }> {
    try{

    if(!id || id.trim()===""){
      throw new HttpException("آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
    }

    const portfolio = await this.prisma.portfolio.findUnique({
      where:{id}
    })

    if(!portfolio){
      throw new HttpException("نمونه کار یافت نشد",HttpStatus.NOT_FOUND);
    }

    await this.prisma.portfolio.update({
      where:{id},
      data:{
        viewCount:{increment:1},
      }
    })


    const formattedPortfolio = {
      id: portfolio.id,
      title: portfolio.title,
      client_name: portfolio.clientName,
      project_url: portfolio.projectUrl || null,
      short_description: portfolio.shortDescription,
      description: portfolio.description,
      cover_image: portfolio.coverImage,
      gallery: portfolio.gallery,
      technologies: portfolio.technologies,
      project_duration: portfolio.projectDuration || null,
      project_date: portfolio.projectDate || null,
      status: portfolio.status.toLowerCase(), 
      is_featured: portfolio.isFeatured,
      view_count: portfolio.viewCount,
      created_at: portfolio.createdAt,
      updated_at: portfolio.updatedAt,
    };

    return {
      success:true,
      message:"نمونه کار با موفقیت دریافت شد",
      portfolio:formattedPortfolio,
    }

    }catch(error){
      console.error("خطا در دریافت نمونه کار" , error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
      "خطا در دریافت نمونه کار رخ داد ",
      HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }


  async createPortfolio(createPortfolioDto: CreatePortfolioDto , userRole:string):Promise<{
    success:boolean;
    message:string;
    newPortfolio:Portfolio;
  }> {
    try{

      const isAdmin = userRole==="admin";
      if(!isAdmin){
        throw new HttpException("شما مجاز به ایجاد نمونه کار نیستید",HttpStatus.FORBIDDEN);
      };

      const data= {
        title:createPortfolioDto.title,
        client_name:createPortfolioDto.clientName,
        project_url:createPortfolioDto.projectUrl || null ,
        short_description:createPortfolioDto.shortDescription,
        description:createPortfolioDto.description,
        cover_image:createPortfolioDto.coverImage,
        gallery:createPortfolioDto.gallery || [],
        technologies:createPortfolioDto.technologies || [],
        project_duration:createPortfolioDto.projectDuration || null,
        project_date:createPortfolioDto.projectDate || [],
        status:"published",
        is_featured:true,
      };

      const newPortfolio = await this.prisma.portfolio.create({
        data:data,
      })

      return {
        success:true,
        message:"نمونه کار جدید با موفقیت ایجاد شد",
        newPortfolio:newPortfolio,
      }

    }catch(error){
      console.error("خطا در ایجاد نمونه کار جدید",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در ایجاد نمونه کار جدید رخ داد",
        HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }



  async updatePortfolio(id: string, updatePortfolioDto: UpdatePortfolioDto , userRole:string):Promise<{
    success:boolean;
    message:string;
    updatedPortfolio:Portfolio;
  }> {
    try{

      if(!id||id.trim()===""){
        throw new HttpException("ایدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      const isAdmin = userRole==="admin";
      if(!isAdmin){
        throw new HttpException("شما مجاز به آپدیت کردن نمونه کار نیستید",HttpStatus.FORBIDDEN);
      }

      const existingPortfolio =await this.prisma.portfolio.findFirst({
        where:{id}
      })

      if(!existingPortfolio){
        throw new HttpException("نمونه کار مورد نظر یافت نشد",HttpStatus.NOT_FOUND);
      }

    const data: any = {};

    if (updatePortfolioDto.title !== undefined) data.title = updatePortfolioDto.title;
    if (updatePortfolioDto.client_name !== undefined) data.clientName = updatePortfolioDto.client_name;
    if (updatePortfolioDto.project_url !== undefined) data.projectUrl = updatePortfolioDto.project_url;
    if (updatePortfolioDto.short_description !== undefined) data.shortDescription = updatePortfolioDto.short_description;
    if (updatePortfolioDto.description !== undefined) data.description = updatePortfolioDto.description;
    if (updatePortfolioDto.cover_image !== undefined) data.coverImage = updatePortfolioDto.cover_image;
    if (updatePortfolioDto.gallery !== undefined) data.gallery = updatePortfolioDto.gallery;
    if (updatePortfolioDto.technologies !== undefined) data.technologies = updatePortfolioDto.technologies;
    if (updatePortfolioDto.project_duration !== undefined) data.projectDuration = updatePortfolioDto.project_duration;
    if (updatePortfolioDto.project_date !== undefined) data.projectDate = updatePortfolioDto.project_date;
    if (updatePortfolioDto.status !== undefined) {data.status = updatePortfolioDto.status.toUpperCase();}
    if (updatePortfolioDto.is_featured !== undefined) data.isFeatured = updatePortfolioDto.is_featured;

      const updatedPortfolio = await this.prisma.portfolio.update({
        where:{id},
        data:data,
      })

      return {
        success:true,
        message:"آپدیت نمونه کار با موفقیت انجام شد",
        updatedPortfolio,
      }

    

    }catch(error){
      console.error("خطا در آپدیت نمونه کار ", error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در آپدیت نمونه کار رخ داد", HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }


  

  async deletePortfolio(id: string , userRole:string):Promise<{
    success:boolean;
    message:string;
    deletedPortfolio: Portfolio;
  }> {
    try{

      if(!id || id.trim()===""){
        throw new HttpException("آیدی نامعتبر است",HttpStatus.BAD_REQUEST);
      }

      const portfolioId = parseInt(id, 10);
       if (isNaN(portfolioId)) {
        throw new HttpException("فرمت آیدی نامعتبر است", HttpStatus.BAD_REQUEST);
       }

      const isAdmin = userRole === "admin";
      if(!isAdmin){
        throw new HttpException("شما مجاز به حذف این نمونه کار نیستید",HttpStatus.FORBIDDEN);
      }

      const existingPortfolio = await this.prisma.portfolio.findUnique({
        where:{id:portfolioId},
      })

      if(!existingPortfolio){
        throw new HttpException("نمونه کار مورد نظر یافت نشد",HttpStatus.NOT_FOUND);
      }

      const deletedPortfolio = await this.prisma.portfolio.delete({
        where:{id:portfolioId},
      })

      return {
        success:true,
        message:"نمونه کار با موفقیت حذف شد",
        deletedPortfolio:deletedPortfolio,
      }
      
    }catch(error){
      console.error("خطا در حذف نمونه کار",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException(
        "خطایی در حذف نمونه کار رخ داد",
         HttpStatus.INTERNAL_SERVER_ERROR);
    }
   
  }
}
