import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma/prisma.module';
import { HealthModule } from './modules/health/health.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdmissionCrmModule } from './modules/admission-crm/admission-crm.module';
import { ErpLabModule } from './modules/erp-lab/erp-lab.module';
import { TasksModule } from './modules/tasks/tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HealthModule,
    UsersModule,
    AuthModule,
    AdmissionCrmModule,
    ErpLabModule,
    TasksModule
  ]
})
export class AppModule {}
