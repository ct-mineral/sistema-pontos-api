import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { PrismaModule } from '../../infra/prisma/prisma.module.js';
import { AdminSeedService } from './admin-seed.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UsersService, AdminSeedService],
})
export class UsersModule {}
