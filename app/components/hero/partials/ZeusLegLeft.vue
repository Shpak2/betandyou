<script setup>
    import { ref, onMounted } from 'vue'

  const { $gsap } = useNuxtApp()
  const leg = ref(null)

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
      yoyo: true,
    })

    tl.to(leg.value, {
      y: -6,
      duration: 0.9,
      ease: 'sine.inOut',
    }).to(leg.value, {
      y: 0,
      duration: 0.9,
      ease: 'sine.inOut',
    })

  })
</script>

<template>
  <div ref="leg" class="zeus zeus-leg__left"></div>
</template>

<style scoped lang="scss">
  .zeus-leg__left {
    background-position: -1046px -340px;
    width: 87px;
    height: 416px;
    top: 293px;
    left: 114px;
    transform-origin: center top;
    transform: rotate(358deg);
  }
</style>