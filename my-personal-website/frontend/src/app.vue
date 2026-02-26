<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/">Home</router-link>
      <router-link to="/skills">Skills</router-link>
    </nav>

    <main class="content">
      <router-view />
    </main>

    <footer class="footer">
      <Guestbook />
    </footer>
  </div>
</template>

<script setup>
import Guestbook from './components/guestbook.vue';
</script>

<style>
/* Basic Purple Theme to match your design */
:root {
  --primary: #6a0dad;
  --dark: #1a1a1a;
  --light: #f4f4f4;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: var(--dark);
  color: var(--light);
}

.navbar {
  background: var(--primary);
  padding: 1rem;
  display: flex;
  gap: 20px;
}

.navbar a {
  color: white;
  text-decoration: none;
  font-weight: bold;
}

.content {
  padding: 20px;
  min-height: 60vh;
}

.footer {
  border-top: 1px solid #444;
  padding: 20px;
  background: #222;
}
</style>