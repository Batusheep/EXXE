<script setup lang="ts">
import { products } from '@/entities/product'
</script>

<template>
    <section class="products-section" id="products">
      <div class="section-top"><div><p class="section-kicker">ЗНАКОМСТВО С EXXE</p><h2>Ваши новые <em>любимчики</em></h2></div><a class="pill-button light" href="https://arvitex.ru/katalog/kosmetika-dlya-vsej-semi.html" target="_blank" rel="noopener noreferrer">Вся продукция <span>↗</span></a></div>
      <div class="product-grid"><a v-for="product in products" :key="product.name" class="product-card" :href="product.link" target="_blank" rel="noopener noreferrer"><div class="product-image"><span class="product-tag">EXXE CARE</span><img :src="product.image" :alt="product.name" loading="lazy"><span class="product-arrow">↗</span></div><div class="product-meta"><span>{{ product.type }}</span><span>{{ product.volume }}</span></div><h3>{{ product.name }}</h3><p>{{ product.description }}</p></a></div>
    </section>

</template>
