import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  createTask(data: { title: string; owner: string; status?: 'TODO' | 'IN_PROGRESS' | 'DONE' }) {
    return this.prisma.projectTask.create({ data: { ...data, status: data.status ?? 'TODO' } });
  }

  listTasks() {
    return this.prisma.projectTask.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
