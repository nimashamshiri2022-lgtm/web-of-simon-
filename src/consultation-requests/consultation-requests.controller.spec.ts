import { Test, TestingModule } from '@nestjs/testing';
import { ConsultationRequestsController } from './consultation-requests.controller';
import { ConsultationRequestsService } from './consultation-requests.service';

describe('ConsultationRequestsController', () => {
  let controller: ConsultationRequestsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConsultationRequestsController],
      providers: [ConsultationRequestsService],
    }).compile();

    controller = module.get<ConsultationRequestsController>(ConsultationRequestsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
