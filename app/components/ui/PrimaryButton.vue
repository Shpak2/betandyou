<script setup>
import { onMounted, ref } from 'vue'

const SPARK_COUNT = 14
const sparks = ref([])

onMounted(() => {
  sparks.value = Array.from({ length: SPARK_COUNT }, (_, index) => {
    const leftOffset = (Math.random() * 40) - 20
    const delay = Math.random() * 1.5
    const duration = 2 + Math.random() * 0.6
    const scale = 0.4 + Math.random() * 0.6

    return {
      id: `${index}-${leftOffset.toFixed(1)}-${delay.toFixed(2)}`,
      leftOffset,
      delay,
      duration,
      scale
    }
  })
})
</script>

<template>
  <a
    href="https://google.com"
    class="bonus-btn"
    target="_blank"
    >
    <span class="bonus-btn__inner">
      <slot>CLAIM NOW</slot>
    </span>

    <span
      v-for="spark in sparks"
      :key="spark.id"
      class="bonus-btn__spark"
      :style="{
        '--spark-left-offset': spark.leftOffset + '%',
        '--spark-delay': spark.delay + 's',
        '--spark-duration': spark.duration + 's',
        '--spark-scale': spark.scale
      }"
    />
  </a>
</template>

<style scoped lang="scss">
.bonus-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  overflow: visible;
  box-shadow: 0px 0px vmin(21px) 0px $shadow-primary-button;
  transform: translateY(-50%);
  text-decoration: none;
  transform-origin: center top;
  opacity: 0;
  transform: rotateX(-90deg) translateY(vmin(-60px));
  animation: btn-enter .8s ease-out forwards .8s;
  &__inner {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: vmin(215px);
    height: vmin(70px);
    border-radius: vmin(3.3px);
    font-weight: 700;
    font-size: vmin(23px);
    line-height: 1.28;
    text-transform: uppercase;
    color: $color-primary-button;
    background: $bg-primary-button;
    text-shadow:
      $border-primary-button vmin(1px) 0px 0px,
      $border-primary-button vmin(0.540302px) vmin(0.841471px) 0px,
      $border-primary-button vmin(-0.416147px) vmin(0.909297px) 0px,
      $border-primary-button vmin(-0.989992px) vmin(0.14112px) 0px,
      $border-primary-button vmin(-0.653644px) vmin(-0.756802px) 0px,
      $border-primary-button vmin(0.283662px) vmin(-0.958924px) 0px,
      $border-primary-button vmin(0.96017px) vmin(-0.279415px) 0px;
  }
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: vmin(-8px);
    transform: translateX(-50%);
    width: 50%;
    height: vmin(26px);
    background: radial-gradient(
      circle at 50% 80%,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 0.85) 24%,
      rgba(255, 255, 255, 0.35) 52%,
      rgba(255, 255, 255, 0) 100%
    );
    filter: blur(vmin(4px));
    mix-blend-mode: screen;
    opacity: 1;
    pointer-events: none;
    animation: bonus-glow-pulse 2.2s ease-in-out infinite;
  }
  &__spark {
    position: absolute;
    left: calc(50% + var(--spark-left-offset));
    top: vmin(-6px);
    width: vmin(3px);
    height: vmin(3px);
    border-radius: 50%;
    background: #ffffff;
    box-shadow:
      0 0 vmin(5px) rgba(255, 255, 255, 0.95),
      0 0 vmin(9px) rgba(255, 255, 255, 0.9);
    pointer-events: none;
    transform: translate3d(-50%, 0, 0) scale(var(--spark-scale));
    opacity: 0;
    animation-name: spark-fly-center;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    animation-duration: var(--spark-duration);
    animation-delay: var(--spark-delay);
  }
}

@keyframes spark-fly-center {
  0% {
    opacity: 0;
    transform: translate3d(-50%, vmin(2px), 0) scale(var(--spark-scale));
  }
  15% {
    opacity: 1;
  }
  55% {
    opacity: 1;
    transform: translate3d(-50%, vmin(-10px), 0) scale(var(--spark-scale));
  }
  100% {
    opacity: 0;
    transform: translate3d(-50%, vmin(-18px), 0) scale(var(--spark-scale));
  }
}

@keyframes bonus-glow-pulse {
  0% {
    opacity: 0.7;
    transform: translateX(-50%) scaleY(0.9);
  }
  35% {
    opacity: 1;
    transform: translateX(-50%) scaleY(1.05);
  }
  70% {
    opacity: 0.85;
    transform: translateX(-50%) scaleY(1);
  }
  100% {
    opacity: 0.7;
    transform: translateX(-50%) scaleY(0.9);
  }
}

@keyframes btn-enter {
    0% {
      opacity: 0;
      transform: rotateX(-90deg) translateY(-100%);
    }
    60% {
      opacity: 1;
      transform: rotateX(6deg) translateY(-46%);
    }
    100% {
      opacity: 1;
      transform: rotateX(-0) translateY(-50%);
    }
  }
</style>