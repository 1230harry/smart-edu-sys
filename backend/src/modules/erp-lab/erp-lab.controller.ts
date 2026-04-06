import { Body, Controller, Get, Post } from '@nestjs/common';
import { ErpLabService } from './erp-lab.service';

class CreateLabSessionDto {
  labName!: string;
  instructor!: string;
  startsAt!: string;
  room!: string;
}

@Controller('erp/labs')
export class ErpLabController {
  constructor(private readonly erpLabService: ErpLabService) {}

  @Post('sessions')
  create(@Body() body: CreateLabSessionDto) {
    return this.erpLabService.scheduleLab(body);
  }

  @Get('sessions')
  list() {
    return this.erpLabService.listLabSessions();
  }
}
