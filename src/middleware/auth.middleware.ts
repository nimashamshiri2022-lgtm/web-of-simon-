// middleware/auth.middleware.ts
import { Injectable, NestMiddleware, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';


@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
  
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      throw new HttpException('توکن احراز هویت یافت نشد', HttpStatus.UNAUTHORIZED);
    }
    
    (req as any ).user = {
      id: '1',
      role: 'user'
    };
    
    next();
  }
}
