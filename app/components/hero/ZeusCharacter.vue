<script setup>
  import { ref, onMounted } from 'vue'
  import ZeusTorso from '@/components/hero/partials/ZeusTorso.vue'
  import ZeusArmRight from '@/components/hero/partials/ZeusArmRight.vue'
  import ZeusArmLeft from '@/components/hero/partials/ZeusArmLeft.vue'
  import ZeusLegRight from '@/components/hero/partials/ZeusLegRight.vue'
  import ZeusLegLeft from '@/components/hero/partials/ZeusLegLeft.vue'
  import ZeusClothes from '@/components/hero/partials/ZeusClothes.vue'
  import ZeusCloak from '@/components/hero/partials/ZeusCloak.vue'
  import ZeusHead from '@/components/hero/partials/ZeusHead.vue'

  const { $gsap } = useNuxtApp()
  const hero = ref(null)

  onMounted(() => {
  // 1️⃣ Виліт знизу — один раз (з CSS-стану до нормального)
  $gsap.to(hero.value, {
    y: 0,          // з translateY(300px) → translateY(0)
    opacity: 1,    // з 0 → 1
    duration: 1,
    ease: 'power3.out',
    onComplete() {
      // 2️⃣ Після цього — нескінченне похитування
      $gsap.to(hero.value, {
        y: -6,              // трохи вгору від поточної позиції
        duration: 0.9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    },
  })
})
</script>

<template>
  <div ref="hero" class="zeus-character">
    <ZeusCloak />
    <ZeusTorso />
    <ZeusLegLeft />
    <ZeusClothes />
    <ZeusLegRight />
    <ZeusArmLeft />
    <ZeusArmRight />
    <ZeusHead />
  </div>
</template>

<style lang="scss">
  .zeus {
    position: absolute;
    background-image: url('@/assets/images/hero-sprite.png');
    background-repeat: no-repeat;
    background-size: auto;
    &-character {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 300px;
      height: 700px;
      transform: translateY(1000px);
      opacity: 0;
      @include respond(sm) {
        margin: 20px auto auto;
      }
      @include respond(lg) {
        margin: auto 10% auto auto;
      }
    }
  }
</style>
