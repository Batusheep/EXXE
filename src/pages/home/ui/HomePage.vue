<script setup lang="ts">
import { BrandHero } from '@/widgets/brand-hero'
import { BrandAbout } from '@/widgets/brand-about'
import { ProductShowcase } from '@/widgets/product-showcase'
</script>

<template>
  <main>
    <BrandHero />
    <BrandAbout />
    <!-- <BrandAbout variant="portrait" /> -->
    <ProductShowcase />
  </main>
</template>
