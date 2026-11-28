import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AhorroModule } from './ahorro/ahorro.module';

@Module({
  imports: [AhorroModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
