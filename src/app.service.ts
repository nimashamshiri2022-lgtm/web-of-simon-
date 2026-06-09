import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  testHealth(): string {
    return 'server running good';
  }
}
