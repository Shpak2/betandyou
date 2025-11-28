<script setup>
  import GameFrame from '@/components/layout/GameFrame.vue';
  import BonusModal from '@/components/overlay/BonusModal.vue';
  import { ref } from 'vue'

  const showBonusModal = ref(false);

  const handleSpin = () => {
    setTimeout(() => {
      showBonusModal.value = true
    }, 4000)
  }
</script>

<template>
  <div class="main">
    <GameFrame @spin="handleSpin" />
    <BonusModal v-if="showBonusModal" />
  </div>
</template>

<style scoped lang="scss">
  .main {
    min-height: 100svh;
    background: url(~/assets/images/bg.webp) no-repeat top center/cover;
    @include respond(lg) {
      background-image: url(~/assets/images/bg-desk.webp);
      background-position: center;
    }
  }
</style>
