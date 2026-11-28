import { Module } from '@nestjs/common';
import { AhorroController } from './ahorro.controller';
import { AhorroService } from './ahorro.service';

@Module({
  controllers: [AhorroController],
  providers: [AhorroService]
})
export class AhorroModule {}
