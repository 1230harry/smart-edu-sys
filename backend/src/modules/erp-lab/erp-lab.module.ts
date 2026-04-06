import { Module } from '@nestjs/common';
import { ErpLabService } from './erp-lab.service';
import { ErpLabController } from './erp-lab.controller';

@Module({
  providers: [ErpLabService],
  controllers: [ErpLabController]
})
export class ErpLabModule {}
