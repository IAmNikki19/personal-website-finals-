import { Module } from '@nestjs/common';
import { GuestbookController } from './guestbook/guestbook.controller';
import { GuestbookService } from './guestbook/guestbook.service';

@Module({
  imports: [],
  controllers: [GuestbookController],
  providers: [GuestbookService],
})
export class AppModule {}