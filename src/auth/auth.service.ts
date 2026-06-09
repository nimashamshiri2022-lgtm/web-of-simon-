import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import jwt from 'jsonwebtoken';


@Injectable()
export class AuthService {




  async login( code : string) {

    try{
      if(!code || code.trim()===""){
        throw new HttpException("کد را وارد کنید",HttpStatus.BAD_REQUEST);
      }

      if(code!== process.env.AdminCode ){
        throw new HttpException("کد اختصاصی وارد شده نادرست می باشد",HttpStatus.BAD_REQUEST);
      }

      const token = jwt.sign(
            { 
                role:"admin"
            },
            process.env.JWT_SECRET as string,
            {expiresIn: "7d"}
        );

       return {
        success:true,
        message:"ورود با موفقیت انجام شد",
        token,
       }  

    }catch(error){
      console.error("خطا در ورود به ناحیه کاربری",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در ورود به ناحیه کاربری رخ داد",HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }





  async logout(id: number) {

    try{

    }catch(error){
      console.error("خطا در ورود به ناحیه کاربری",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در ورود به ناحیه کاربری رخ داد",HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }





  async refreshToken(id: number, updateAuthDto: UpdateAuthDto) {

    try{

    }catch(error){
      console.error("خطا در ورود به ناحیه کاربری",error);

      if(error instanceof HttpException){
        throw error;
      }

      throw new HttpException("خطایی در ورود به ناحیه کاربری رخ داد",HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  
}
