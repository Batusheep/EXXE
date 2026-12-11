<script setup lang="ts">
import { image10 } from '@/shared/assets'
import portrait from '@/shared/assets/images/brand-portrait-cutout.png'

withDefaults(defineProps<{ variant?: 'original' | 'portrait' }>(), {
  variant: 'original',
})
</script>

<template>
    <section class="about-section" :class="{ 'about-section--portrait': variant === 'portrait' }" :id="variant === 'portrait' ? 'about-portrait' : 'about'">
      <div class="about-label"><span class="label-dot"></span> СОЗДАНО ДЛЯ ВАС</div>
      <div class="about-copy"><p class="section-kicker">НЕМНОГО О НАС</p><h2>Красота — это<br><em>быть собой.</em></h2><p>Мы верим, что забота о себе начинается с простых вещей. EXXE создаёт средства, которые делают ежедневные ритуалы чуть приятнее, а вас — увереннее в себе.</p><a href="#products" class="text-link">Открыть для себя EXXE <span>↗</span></a></div>
      <div v-if="variant === 'portrait'" class="about-portrait"><img :src="portrait" alt="Портрет девушки в белой блузе" loading="lazy" width="1122" height="1402"></div>
      <div v-else class="about-image"><img :src="image10" alt="Косметический флакон в мягком свете" loading="lazy"><span class="glass-note">A moment<br><i>for yourself.</i></span></div>
    </section>


</template>

<style scoped>
.about-section--portrait {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 740px;
  padding: 100px 5% 0;
  grid-template-columns: minmax(0, .45fr) minmax(0, 1fr) minmax(0, 1.65fr);
  gap: 4%;
  background: #F5F2EF;
}

.about-section--portrait .about-label {
  padding-top: 16px;
  color: #62584e;
}

.about-section--portrait .about-copy {
  align-self: center;
  padding-bottom: 100px;
  position: relative;
  z-index: 1;
}

.about-section--portrait .section-kicker {
  display: none;
}

.about-section--portrait .about-copy h2 {
  font-size: clamp(44px, 4.5vw, 72px);
  letter-spacing: -.035em;
  margin-top: 0;
}

.about-section--portrait .about-copy > p {
  color: #62584e;
}

.about-portrait {
  align-self: end;
  height: 640px;
  position: relative;
}

.about-portrait img {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  max-width: none;
  height: 100%;
  object-fit: contain;
}

.about-section--portrait .text-link:focus-visible {
  outline: 2px solid #62584e;
  outline-offset: 6px;
}

@media (max-width: 1000px) {
  .about-section--portrait {
    min-height: 620px;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    padding-top: 64px;
  }

  .about-section--portrait .about-label {
    grid-column: 1 / -1;
    padding-top: 0;
  }

  .about-section--portrait .about-copy {
    padding-bottom: 64px;
  }

  .about-portrait {
    height: 520px;
  }
}

@media (max-width: 650px) {
  .about-section--portrait {
    display: flex;
    min-height: 0;
    padding: 48px 6% 0;
    gap: 28px;
  }

  .about-section--portrait .about-copy {
    align-self: stretch;
    padding-bottom: 0;
  }

  .about-section--portrait .about-copy h2 {
    font-size: clamp(40px, 11vw, 56px);
    margin-bottom: 20px;
  }

  .about-portrait {
    align-self: stretch;
    height: 440px;
    margin-top: 4px;
  }
}
</style>
