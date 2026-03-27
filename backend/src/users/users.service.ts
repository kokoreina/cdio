import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { unlink } from 'node:fs/promises';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.UserCreateInput): Promise<User> {
    return this.prisma.user.create({ data });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async createAuditLog(userId: number, action: string, description: string) {
    return this.prisma.auditLog.create({
      data: {
        userId,
        action,
        description,
      },
    });
  }

  async findAllForAdmin() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            documents: true,
            reports: true,
            auditLogs: true,
          },
        },
      },
    });

    return users.map((user) => ({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
      createdAt: user.createdAt,
      documentsCount: user._count.documents,
      reportsCount: user._count.reports,
      activitiesCount: user._count.auditLogs,
    }));
  }

  async getAdminStats() {
    const [users, documents, reports] = await Promise.all([
      this.prisma.user.count({ where: { role: 'USER' } }),
      this.prisma.document.count(),
      this.prisma.summaryReport.count(),
    ]);

    return { users, documents, reports };
  }

  async getUserActivityForAdmin(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        documents: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            originalName: true,
            status: true,
            createdAt: true,
            size: true,
          },
        },
        reports: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            title: true,
            status: true,
            createdAt: true,
          },
        },
        auditLogs: {
          orderBy: { createdAt: 'desc' },
          take: 30,
          select: {
            id: true,
            action: true,
            description: true,
            createdAt: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy tài khoản.');
    }

    return {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      },
      documents: user.documents,
      reports: user.reports,
      activities: user.auditLogs,
    };
  }

  async deleteUserByAdmin(userId: number, adminId: number) {
    if (userId === adminId) {
      throw new BadRequestException('Bạn không thể tự xóa tài khoản admin đang đăng nhập.');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { documents: true },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy tài khoản.');
    }

    if (user.role === 'ADMIN') {
      throw new BadRequestException('Không thể xóa tài khoản admin.');
    }

    await this.prisma.user.delete({ where: { id: userId } });

    await Promise.all(
      user.documents.map(async (document) => {
        try {
          await unlink(document.storagePath);
        } catch {
          // ignore missing files
        }
      }),
    );

    await this.createAuditLog(
      adminId,
      'DELETE_USER',
      `Đã xóa tài khoản ${user.fullName} (${user.email}).`,
    );

    return { message: 'Đã xóa tài khoản thành công.' };
  }
}
