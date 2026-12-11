<script setup lang="ts">
import { categories, mobileCategories } from '@/entities/category'
import { image09 } from '@/shared/assets'
const activeSlide = 0
const slides = [
  { eyebrow: 'BEAUTY. CARE. CONFIDENCE.', title: 'Красота начинается с заботы о себе', text: 'Современная косметика для ежедневных ритуалов, которые хочется повторять.' },
  // { eyebrow: 'A LITTLE MOMENT FOR YOU.', title: 'Время, которое принадлежит только вам', text: 'Текстуры, ароматы и формулы, которые превращают уход в удовольствие.' },
  // { eyebrow: 'EVERYDAY BEAUTY RITUALS.', title: 'Ваша красота — в ваших привычках', text: 'Продуманный уход на каждый день для всей семьи.' },
]

</script>

<template>
    <section class="hero" id="top">
      <div class="hero-image" aria-hidden="true"></div>
      <div class="hero-content">
        <div class="mobile-hero-copy">
          <p class="eyebrow">УХОД КАЖДЫЙ ДЕНЬ</p>
          <h1>Красота<br>в простых<br>моментах.</h1>
          <p class="hero-description">Средства для ухода за всей семьёй — от ежедневных ритуалов до особенных ароматов.</p>
          <a class="pill-button" href="#categories">Открыть коллекции <span>↗</span></a>
        </div>
        <div class="hero-copy" :key="activeSlide">
          <p class="eyebrow">{{ slides[activeSlide]?.eyebrow }}</p>
          <h1><span>EXXE —</span><br>{{ slides[activeSlide]?.title }}</h1>
          <p class="hero-description">{{ slides[activeSlide]?.text }}</p>
          <a class="pill-button" href="#about">О бренде <span>↗</span></a>
        </div>
        <div class="hero-product-frame">
          <img class="hero-product" :src="image09" alt="Коллекция средств EXXE для ухода за телом" fetchpriority="high">
        </div>
        <img class="hero-product-mobile" :src="image09" alt="" aria-hidden="true" fetchpriority="high">
      </div>
      <!-- <div class="slide-controls" aria-label="Слайды">
        <button v-for="(_, index) in slides" :key="index" :class="{ active: activeSlide === index }" :aria-label="`Слайд ${index + 1}`" :aria-pressed="activeSlide === index" @click="activeSlide = index"></button>
      </div> -->
      <div class="hero-bottom">
        <div class="category-heading"><span class="desktop-category-heading">ВЫБЕРИТЕ СВОЙ РИТУАЛ</span><span class="mobile-category-heading">Линейки EXXE</span><span class="category-count">01 — 04</span></div>
        <div class="category-grid" id="categories">
          <a v-for="category in categories" :key="category.number" :href="category.link" target="_blank" rel="noopener noreferrer" class="category-card">
            <img class="category-image" :src="category.image" :alt="`${category.name} EXXE`" loading="lazy">
            <span class="category-overlay"></span>
            <span class="category-details"><span class="category-name">{{ category.name }}</span><span class="category-number">{{ category.number }}</span></span>
            <span class="round-arrow">↗</span>
          </a>
        </div>
        <div class="mobile-category-grid">
          <a v-for="(category, index) in mobileCategories" :key="category.name" :href="category.link" target="_blank" rel="noopener noreferrer" class="mobile-category-card" :style="{ backgroundImage: `url('${category.image}')` }">
            <span>{{ category.name }}</span><b v-if="index < 2">→</b>
          </a>
        </div>
        <div class="mobile-extras">
          <a class="mobile-news" id="news" href="https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-men-kosmetika-dlya-muzhchin.html" target="_blank" rel="noopener noreferrer">
            <span class="mobile-extra-kicker">НОВОСТИ БРЕНДА</span>
            <strong>Новые средства<br>EXXE MEN уже в каталоге</strong>
            <span class="mobile-extra-link">Подробнее ↗</span>
          </a>
          <a class="mobile-partners" href="https://arvitex.ru/" target="_blank" rel="noopener noreferrer"><span class="partner-mark">◇</span><span>Сотрудничество<br>и оптовые поставки</span><b>↗</b></a>
        </div>
      </div>
    </section>


</template>
