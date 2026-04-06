import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ErpLabService {
  constructor(private readonly prisma: PrismaService) {}

  scheduleLab(data: { labName: string; instructor: string; startsAt: string; room: string }) {
    return this.prisma.labSession.create({
      data: {
        ...data,
        startsAt: new Date(data.startsAt)
      }
    });
  }

  listLabSessions() {
    return this.prisma.labSession.findMany({ orderBy: { startsAt: 'asc' } });
  }
}
