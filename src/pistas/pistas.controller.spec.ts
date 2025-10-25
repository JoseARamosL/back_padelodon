import { Test, TestingModule } from '@nestjs/testing';
import { PistasController } from './pistas.controller';

describe('PistasController', () => {
  let controller: PistasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PistasController],
    }).compile();

    controller = module.get<PistasController>(PistasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
