import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AdmissionCrmService {
  constructor(private readonly prisma: PrismaService) {}

  createLead(data: { name: string; email: string; program: string }) {
    return this.prisma.admissionLead.create({ data });
  }

  listLeads() {
    return this.prisma.admissionLead.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
