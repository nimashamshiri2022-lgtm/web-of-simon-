import { Module } from '@nestjs/common';
import { ConsultationRequestsService } from './consultation-requests.service';
import { ConsultationRequestsController } from './consultation-requests.controller';

@Module({
  controllers: [ConsultationRequestsController],
  providers: [ConsultationRequestsService],
})
export class ConsultationRequestsModule {}
