import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateReportDto } from './create-report.dto';

@Injectable()
export class ReportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  async create(ownerId: number, dto: CreateReportDto) {
    const documents = await this.prisma.document.findMany({
      where: { id: { in: dto.documentIds }, ownerId },
      select: { id: true, originalName: true, createdAt: true },
    });

    if (documents.length !== dto.documentIds.length) {
      throw new BadRequestException('Có tài liệu không hợp lệ hoặc không thuộc tài khoản này.');
    }

    const summary = [
      `Báo cáo tổng hợp từ ${documents.length} tài liệu.`,
      ...documents.map((document, index) => `${index + 1}. ${document.originalName}`),
      dto.instructions ? `Yêu cầu thêm: ${dto.instructions}` : '',
      'Phần trích xuất AI chi tiết sẽ được nối vào endpoint này ở bước tiếp theo.',
    ]
      .filter(Boolean)
      .join('\n');

    const report = await this.prisma.summaryReport.create({
      data: {
        ownerId,
        title: dto.title,
        summary,
        status: 'DRAFT',
        documents: {
          create: documents.map((document) => ({ documentId: document.id })),
        },
      },
      include: {
        documents: {
          include: {
            document: {
              select: { id: true, originalName: true },
            },
          },
        },
      },
    });

    await this.usersService.createAuditLog(
      ownerId,
      'CREATE_REPORT',
      `Đã tạo báo cáo ${dto.title} từ ${documents.length} tài liệu.`,
    );

    return report;
  }

  async findAll(ownerId: number) {
    return this.prisma.summaryReport.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
      include: {
        documents: {
          include: {
            document: {
              select: { id: true, originalName: true },
            },
          },
        },
      },
    });
  }
}
