import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateReportDto } from './create-report.dto';
import { ReportsService } from './reports.service';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  create(
    @CurrentUser() user: { userId: number },
    @Body() dto: CreateReportDto,
  ) {
    return this.reportsService.create(user.userId, dto);
  }

  @Get()
  findAll(@CurrentUser() user: { userId: number }) {
    return this.reportsService.findAll(user.userId);
  }
}
