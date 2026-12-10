<script setup lang="ts">
import { ref } from 'vue'
const menuOpen = ref(false)
</script>

<template>
  <header class="site-header">
    <a href="#top" class="logo" aria-label="EXXE — на главную">EXXE<span>®</span></a>
    <nav class="desktop-nav" aria-label="Основная навигация">
      <a href="#about">О бренде</a><a href="#categories">Продукция <span class="chevron">⌄</span></a><a href="https://arvitex.ru/" target="_blank" rel="noopener noreferrer">Партнёрам</a><a href="#contacts">Контакты</a>
    </nav>
    <a class="header-link" href="https://arvitex.ru/" target="_blank" rel="noopener noreferrer">Перейти на arvitex.ru <span>↗</span></a>
    <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-label="Открыть меню" @click="menuOpen = !menuOpen"><span></span><span></span></button>
    <nav v-if="menuOpen" class="mobile-nav" aria-label="Мобильная навигация" @click="menuOpen = false"><a href="#about">О бренде</a><a href="#categories">Продукция</a><a href="https://arvitex.ru/" target="_blank" rel="noopener noreferrer">Партнёрам</a><a href="#contacts">Контакты</a></nav>
  </header>
  <router-view />
  <footer id="contacts"><a href="#top" class="footer-logo">EXXE</a><p>Красота в каждом моменте.</p><div><a href="https://arvitex.ru/" target="_blank" rel="noopener noreferrer">Связаться с нами ↗</a><span>© EXXE, 2026</span></div></footer>
</template>
