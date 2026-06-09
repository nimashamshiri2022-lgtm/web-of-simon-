import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from "./prisma/prisma.module";
import { CommentsModule } from './comments/comments.module';
import { ConsultationRequestsModule } from './consultation-requests/consultation-requests.module';
import { PortfolioModule } from './portfolio/portfolio.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [CommentsModule , PrismaModule, ConsultationRequestsModule, PortfolioModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
