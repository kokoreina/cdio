import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { unlink } from 'node:fs/promises';
import { PrismaService } from '../database/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class DocumentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
  ) {}

  async create(ownerId: number, file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Chưa có file được tải lên.');
    }

    const extension = this.getExtension(file.originalname);
    if (!['doc', 'docx'].includes(extension)) {
      throw new BadRequestException('Chỉ hỗ trợ file .doc hoặc .docx');
    }

    const document = await this.prisma.document.create({
      data: {
        ownerId,
        originalName: file.originalname,
        storedName: file.filename,
        mimeType: file.mimetype,
        extension,
        size: file.size,
        storagePath: file.path,
        status: 'UPLOADED',
      },
      select: {
        id: true,
        originalName: true,
        extension: true,
        size: true,
        status: true,
        createdAt: true,
      },
    });

    await this.usersService.createAuditLog(
      ownerId,
      'UPLOAD_DOCUMENT',
      `Đã tải lên tài liệu ${file.originalname}.`,
    );

    return document;
  }

  async findAllByOwner(ownerId: number) {
    return this.prisma.document.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        originalName: true,
        extension: true,
        size: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async remove(ownerId: number, documentId: number) {
    const document = await this.prisma.document.findFirst({
      where: { id: documentId, ownerId },
    });

    if (!document) {
      throw new NotFoundException('Không tìm thấy tài liệu.');
    }

    await this.prisma.document.delete({ where: { id: documentId } });
    try {
      await unlink(document.storagePath);
    } catch {
      // ignore file delete error
    }

    await this.usersService.createAuditLog(
      ownerId,
      'DELETE_DOCUMENT',
      `Đã xóa tài liệu ${document.originalName}.`,
    );

    return { message: 'Đã xóa tài liệu.' };
  }

  private getExtension(fileName: string) {
    return fileName.split('.').pop()?.toLowerCase() ?? '';
  }
}
