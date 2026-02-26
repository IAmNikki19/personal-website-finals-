import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';

@Injectable()
export class CommentsService {
  // Use your Supabase URL and Anon Key here
  private supabase = createClient('https://akiwljiefldoljalzpfk.supabase.co', 'sb_publishable_qn4Kh6-2Qqs85wrRFxrgag_p9_lY9qJ');

  async findAll() {
    const { data } = await this.supabase.from('comments').select('*');
    return data;
  }

  async create(name: string, content: string) {
    const { data } = await this.supabase.from('comments').insert([{ name, content }]);
    return data;
  }
}