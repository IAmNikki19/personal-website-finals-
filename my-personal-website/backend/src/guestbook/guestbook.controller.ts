import { Controller, Get, Post, Body } from '@nestjs/common';
import { GuestbookService } from './guestbook.service';

@Controller('guestbook') // This makes your URL: your-site.vercel.app/guestbook
export class GuestbookController {
  constructor(private readonly guestbookService: GuestbookService) {}

  @Get()
  async getAll() {
    return await this.guestbookService.findAll();
  }

  @Post()
  async create(@Body() body: { name: string; content: string }) {
    return await this.guestbookService.create(body.name, body.content);
  }
}