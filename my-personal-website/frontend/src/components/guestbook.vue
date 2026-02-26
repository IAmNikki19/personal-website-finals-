<template>
  <div class="guestbook-container">
    <h3>Guestbook</h3>
    <form @submit.prevent="submitComment">
      <input v-model="newName" placeholder="Your Name" required />
      <textarea v-model="newMessage" placeholder="Leave a message" required></textarea>
      <button type="submit">Send</button>
    </form>

    <hr />

    <div v-for="comment in comments" :key="comment.id" class="comment-card">
      <strong>{{ comment.name }}</strong>: {{ comment.content }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const comments = ref([]);
const newName = ref('');
const newMessage = ref('');

const fetchComments = async () => {
  const res = await fetch('YOUR_NESTJS_API_URL/comments');
  comments.value = await res.json();
};

const submitComment = async () => {
  await fetch('YOUR_NESTJS_API_URL/comments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: newName.value, content: newMessage.value })
  });
  newName.value = ''; newMessage.value = '';
  fetchComments(); // Refresh list
};

onMounted(fetchComments);
</script>