import { Module } from '@nestjs/common';
import { AdmissionCrmService } from './admission-crm.service';
import { AdmissionCrmController } from './admission-crm.controller';

@Module({
  providers: [AdmissionCrmService],
  controllers: [AdmissionCrmController]
})
export class AdmissionCrmModule {}
