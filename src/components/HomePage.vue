<script setup lang="ts">
import { ref } from 'vue'

const activeSlide = ref(0)
const slides = [
  { eyebrow: 'BEAUTY. CARE. CONFIDENCE.', title: 'Красота начинается с заботы о себе', text: 'Современная косметика для ежедневных ритуалов, которые хочется повторять.' },
  { eyebrow: 'A LITTLE MOMENT FOR YOU.', title: 'Время, которое принадлежит только вам', text: 'Текстуры, ароматы и формулы, которые превращают уход в удовольствие.' },
  { eyebrow: 'EVERYDAY BEAUTY RITUALS.', title: 'Ваша красота — в ваших привычках', text: 'Продуманный уход на каждый день для всей семьи.' },
]
const categories = [
  { number: '01', name: 'Уход за лицом', image: 'https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2Fd5c7d3a42f9c474ca46f40c38ecdbc6b?format=webp&width=800&height=1200', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-litsa.html' },
  { number: '02', name: 'Уход за волосами', image: 'https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2F2786578b341d42509f918eecc2500277?format=webp&width=800&height=1200', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-ukhod-za-volosami.html' },
  { number: '03', name: 'Уход за телом', image: 'https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2Ff578b85373654d42b0024dcc39bf7596?format=webp&width=800&height=1200', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-tela.html' },
  { number: '04', name: 'Ароматы для душа', image: 'https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2F9e00109c82fa4296b3f27e80a377628b?format=webp&width=800&height=1200', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-tela/exxe-parfyumirovannye-geli-dlya-dusha.html' },
  { number: '05', name: 'Сыворотки', image: 'https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2Fa07825a8409d40df8b4840fb2873ed84?format=webp&width=800&height=1200', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-litsa.html' },
]
const mobileCategories = [
  { name: 'Уход за телом', image: categories[2].image, link: categories[2].link },
  { name: 'Уход за волосами', image: categories[1].image, link: categories[1].link },
  { name: 'EXXE MEN', image: categories[3].image, link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-men-kosmetika-dlya-muzhchin.html' },
  { name: 'Уход за лицом', image: categories[0].image, link: categories[0].link },
]
const products = [
  { type: 'УХОД ЗА ВОЛОСАМИ', name: 'Шампунь-кондиционер 2в1 «Объём и сияние»', description: 'Мягкое очищение, естественный блеск и объём.', volume: '400 мл', image: 'https://arvitex.ru/images/virtuemart/product/resized/шампунь%20витамин_500x0.jpg', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-ukhod-za-volosami/exxe-ukhod-za-volosami-1/exxe-vitamin-pro/exxe-shampun-konditsioner-dlya-volos-2v1-vitamin-pro-ob-d1-8ajom-i-siyanie-2c-400-ml-2114-detail.html' },
  { type: 'УХОД ЗА ВОЛОСАМИ', name: 'Бальзам-ополаскиватель «Объём и сияние»', description: 'Уход и увлажнение для естественного блеска.', volume: '400 мл', image: 'https://arvitex.ru/images/virtuemart/product/resized/бальзам%20витамин_500x0.jpg', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-ukhod-za-volosami/exxe-ukhod-za-volosami-1/exxe-vitamin-pro/exxe-shampun-konditsioner-dlya-volos-2v1-vitamin-pro-ob-d1-8ajom-i-siyanie-2c-400-ml-2112-2115-detail.html' },
  { type: 'УХОД ЗА ТЕЛОМ', name: 'Парфюмированный гель для душа «Дикая вишня и миндаль»', description: 'Ароматный уход для особенного настроения.', volume: '400 мл', image: 'https://arvitex.ru/images/virtuemart/product/resized/EXXE%20%D0%93%D0%B5%D0%BB%D1%8C%20%D0%B4%D0%BB%D1%8F%20%D0%B4%D1%83%D1%88%D0%B0%20%D0%92%D0%B8%D1%88%D0%BD%D1%8F%20%D0%BF%D0%B0%D1%80%D1%84%D1%8E%D0%BC%2C%20400%20%D0%BC%D0%BB_500x0.jpg', link: 'https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi/exxe-sredstva-dlya-tela/exxe-parfyumirovannye-geli-dlya-dusha/exxe-parfyumirovannyj-gel-dlya-dusha-dikaya-vishnya-i-mindal-2c-400-ml-detail.html' },
]
</script>

<template>
  <main>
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
          <img class="hero-product" src="https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2F0fb12f164ce5485e8643f9c8c42ac043?format=webp&width=800&height=1200" alt="Коллекция средств EXXE для ухода за телом" fetchpriority="high">
        </div>
        <img class="hero-product-mobile" src="https://cdn.builder.io/api/v1/image/assets%2F7ddd0f2ca2eb4ae8a57e970591e980c5%2F0fb12f164ce5485e8643f9c8c42ac043?format=webp&width=800&height=1200" alt="" aria-hidden="true" fetchpriority="high">
      </div>
      <div class="slide-controls" aria-label="Слайды">
        <button v-for="(_, index) in slides" :key="index" :class="{ active: activeSlide === index }" :aria-label="`Слайд ${index + 1}`" :aria-pressed="activeSlide === index" @click="activeSlide = index"></button>
      </div>
      <div class="hero-bottom">
        <div class="category-heading"><span class="desktop-category-heading">ВЫБЕРИТЕ СВОЙ РИТУАЛ</span><span class="mobile-category-heading">Линейки EXXE</span><span class="category-count">01 — 05</span></div>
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

    <section class="about-section" id="about">
      <div class="about-label"><span class="label-dot"></span> СОЗДАНО ДЛЯ ВАС</div>
      <div class="about-copy"><p class="section-kicker">НЕМНОГО О НАС</p><h2>Красота — это<br><em>быть собой.</em></h2><p>Мы верим, что забота о себе начинается с простых вещей. EXXE создаёт средства, которые делают ежедневные ритуалы чуть приятнее, а вас — увереннее в себе.</p><a href="#products" class="text-link">Открыть для себя EXXE <span>↗</span></a></div>
      <div class="about-image"><img src="https://images.pexels.com/photos/8128061/pexels-photo-8128061.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Косметический флакон в мягком свете" loading="lazy"><span class="glass-note">A moment<br><i>for yourself.</i></span></div>
    </section>

    <section class="products-section" id="products">
      <div class="section-top"><div><p class="section-kicker">ЗНАКОМСТВО С EXXE</p><h2>Ваши новые <em>любимчики</em></h2></div><a class="pill-button light" href="https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi.html" target="_blank" rel="noopener noreferrer">Вся продукция <span>↗</span></a></div>
      <div class="product-grid"><a v-for="product in products" :key="product.name" class="product-card" :href="product.link" target="_blank" rel="noopener noreferrer"><div class="product-image"><span class="product-tag">EXXE CARE</span><img :src="product.image" :alt="product.name" loading="lazy"><span class="product-arrow">↗</span></div><div class="product-meta"><span>{{ product.type }}</span><span>{{ product.volume }}</span></div><h3>{{ product.name }}</h3><p>{{ product.description }}</p></a></div>
    </section>
  </main>
</template>
