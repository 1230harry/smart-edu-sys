import { Body, Controller, Get, Post } from '@nestjs/common';
import { AdmissionCrmService } from './admission-crm.service';

class CreateLeadDto {
  name!: string;
  email!: string;
  program!: string;
}

@Controller('admission/leads')
export class AdmissionCrmController {
  constructor(private readonly admissionCrmService: AdmissionCrmService) {}

  @Post()
  create(@Body() body: CreateLeadDto) {
    return this.admissionCrmService.createLead(body);
  }

  @Get()
  list() {
    return this.admissionCrmService.listLeads();
  }
}
