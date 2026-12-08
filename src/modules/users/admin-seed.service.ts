import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../../infra/prisma/prisma.service.js';

@Injectable()
export class AdminSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AdminSeedService.name);

  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const enrollment = this.configService
      .get<string>('SEED_ADMIN_ENROLLMENT')
      ?.trim();
    if (!enrollment) return;

    const now = new Date();
    const existing = await this.prismaService.users.findUnique({
      where: { suap_enrollment: enrollment },
    });
    if (existing) {
      this.logger.log(`Seed: matrícula ${enrollment} já cadastrada`);
      return;
    }

    await this.prismaService.users.upsert({
      where: { suap_enrollment: enrollment },
      update: {},
      create: {
        id: randomUUID(),
        suap_enrollment: enrollment,
        status: true,
        created_at: now,
        updated_at: now,
      },
    });
    this.logger.log(`Seed: usuário com matrícula ${enrollment} cadastrado`);
  }
}
