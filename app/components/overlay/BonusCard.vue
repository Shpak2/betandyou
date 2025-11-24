<script setup>
  import Logo from '@/components/ui/Logo.vue';
  import PrimaryButton from '@/components/ui/PrimaryButton.vue';
</script>

<template>
  <div class="bonus-card">
    <Logo />

    <div class="bonus-card__inner">
      <h2>YOU WIN!</h2>
      <div class="bonus-card__value">450%</div>
      <p class="bonus-card__subtitle">DEPOSIT BONUS</p>
    </div>

    <PrimaryButton label="CLAIM NOW" />
  </div>
</template>

<style scoped lang="scss">
  h2 {
    margin: 0;
    line-height: 1;
    font-size: vmin(23.77px);
    font-weight: 800;
    text-transform: uppercase;
  }
  .bonus-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    &__inner {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: vmin(11px);
      padding: vmin(39px) 0 vmin(69px);
      width: vmin(308px);
      background: $bg-logo;
      transform-origin: center top;
      opacity: 0;
      transform: rotateX(-90deg) translateY(vmin(-60px));
      animation: card-enter .8s ease-out forwards .6s;
    }
    &__value {
      font-size: vmin(72.3px);
      font-weight: 900;
      line-height: 1;
      color: $color-bonus-primary;
    }
    &__subtitle {
      margin: 0;
      font-size: vmin(23.94px);
      font-weight: 800;
      line-height: 1;
      text-transform: uppercase;
      color: $color-bonus-secondary;
    }
  }
  @keyframes card-enter {
    0% {
      opacity: 0;
      transform: rotateX(-90deg) translateY(vmin(-60px));
    }
    60% {
      opacity: 1;
      transform: rotateX(6deg) translateY(vmin(6px));
    }
    100% {
      opacity: 1;
      transform: rotateX(-0) translateY(0);
    }
  }
</style>