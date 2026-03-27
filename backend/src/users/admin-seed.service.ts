import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AdminSeedService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    const adminEmail = this.configService.get<string>('ADMIN_EMAIL', 'admin@docusync.local');
    const adminPassword = this.configService.get<string>('ADMIN_PASSWORD', 'Admin@123456');
    const adminFullName = this.configService.get<string>('ADMIN_FULL_NAME', 'System Admin');

    const existingAdmin = await this.prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (existingAdmin) {
      if (existingAdmin.role !== 'ADMIN') {
        await this.prisma.user.update({
          where: { id: existingAdmin.id },
          data: { role: 'ADMIN' },
        });
      }
      return;
    }

    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await this.prisma.user.create({
      data: {
        fullName: adminFullName,
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
      },
    });
  }
}
