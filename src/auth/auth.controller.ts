import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}




  @Post("login")
  async login(@Body() code:string) {
    return await this.authService.login(code);
  }


  @Post("logout")
  async logout(@Body() createAuthDto: CreateAuthDto) {
    return await this.authService.logout(createAuthDto);
  }


  @Post("refreshToken")
  async refreshToken(@Body() createAuthDto: CreateAuthDto) {
    return await this.authService.refreshToken(createAuthDto);
  }

}
