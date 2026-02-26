import { Controller, Get, Post, Body } from '@nestjs/common';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get() // GET method for "List/Select" requirement
  async getAll() {
    return await this.commentsService.findAll();
  }

  @Post() // POST method for "Insert" requirement
  async create(@Body() body: { name: string; content: string }) {
    return await this.commentsService.create(body.name, body.content);
  }
}