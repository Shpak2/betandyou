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
      y: -4,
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
  <div ref="leg" class="zeus zeus-leg__right"></div>
</template>

<style scoped lang="scss">
  .zeus-leg__right {
    background-position: -1507px -288px;
    width: 320px;
    height: 87px;
    top: 249px;
    left: 116px;
    transform-origin: center left;
    transform: rotate(92deg);
  }
</style>