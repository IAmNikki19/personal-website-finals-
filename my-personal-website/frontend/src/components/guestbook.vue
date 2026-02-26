<script setup>
import { ref, onMounted } from 'vue';

const comments = ref([]);
const name = ref('');
const content = ref('');

// Change this to your actual Vercel Backend URL after deploying
const API_URL = 'https://your-backend.vercel.app/comments';

const fetchComments = async () => {
  const res = await fetch(API_URL);
  comments.value = await res.json();
};

const sendComment = async () => {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name.value, content: content.value })
  });
  name.value = ''; content.value = '';
  fetchComments();
};

onMounted(fetchComments);
</script>

<template>
  <div class="guestbook">
    <form @submit.prevent="sendComment">
      <input v-model="name" placeholder="Name" required />
      <textarea v-model="content" placeholder="Message" required></textarea>
      <button type="submit">Post</button>
    </form>
    <div v-for="c in comments" :key="c.id" class="comment">
      <strong>{{ c.name }}</strong>: {{ c.content }}
    </div>
  </div>
</template>