import { Body, Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';

class CreateTaskDto {
  title!: string;
  owner!: string;
  status?: 'TODO' | 'IN_PROGRESS' | 'DONE';
}

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() body: CreateTaskDto) {
    return this.tasksService.createTask(body);
  }

  @Get()
  list() {
    return this.tasksService.listTasks();
  }
}
