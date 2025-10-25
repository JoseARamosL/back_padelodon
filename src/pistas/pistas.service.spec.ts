import { Test, TestingModule } from '@nestjs/testing';
import { PistasService } from './pistas.service';

describe('PistasService', () => {
  let service: PistasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PistasService],
    }).compile();

    service = module.get<PistasService>(PistasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
