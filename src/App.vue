<template>
  <div id="app" class="app">
    <Header />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/AppHeader.vue'
import Footer from './components/AppFooter.vue'
</script>

<style>
@import './style.css';
@import '/assets/index.css';
@import '/assets/main.css';
@import '/assets/header.css';
@import '/assets/flags.css';
@import '/plugins/boostrap/css/bootstrap.min.css';
@import '/plugins/slick-master/slick.css';
@import '/plugins/fontawesome-free/css/all.min.css';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}
</style>
