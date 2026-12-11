<script setup lang="ts">
import { SiteHeader } from '@/widgets/site-header'
import { SiteFooter } from '@/widgets/site-footer'
</script>

<template>
  <SiteHeader />
  <router-view />
  <SiteFooter />
</template>
