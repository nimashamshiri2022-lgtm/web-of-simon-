import { Test, TestingModule } from '@nestjs/testing';
import { ConsultationRequestsService } from './consultation-requests.service';

describe('ConsultationRequestsService', () => {
  let service: ConsultationRequestsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConsultationRequestsService],
    }).compile();

    service = module.get<ConsultationRequestsService>(ConsultationRequestsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
