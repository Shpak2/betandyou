<script setup>
import { ref, computed, onMounted } from 'vue'
import PlayButton from '@/components/ui/PlayButton.vue'

const rows = 4
const cols = 6

const symbolNames = [
  'gool_hv_2',
  'gool_hv3',
  'gool_lv_1_orange',
  'gool_lv_2_purple',
  'gool_lv_3_yellow',
  'gool_hv1',
  'gool_hv4',
  'gool_lv_5_blue',
  'gool_wild_win',
  'gool_lv_4_green'
]

const symbolFiles = import.meta.glob('@/assets/images/symbols/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})

const symbolMap = Object.fromEntries(
  Object.entries(symbolFiles).map(([path, url]) => {
    const filename = path.split('/').pop() || ''
    const name = filename.replace('.webp', '')
    return [name, url]
  })
)

const getRandomName = () =>
  symbolNames[Math.floor(Math.random() * symbolNames.length)]

const makeCell = (name, isWin = false) => ({
  name,
  src: symbolMap[name],
  isWin,
  winDelay: isWin ? Math.floor(Math.random() * 180) : 0
})

const createRandomGrid = () => {
  const result = []
  for (let i = 0; i < rows * cols; i++) {
    result.push(makeCell(getRandomName(), false))
  }
  return result
}

const createWinningGrid = () => {
  const grid = []
  const winningName = getRandomName()
  const winningRow = Math.floor(Math.random() * rows)

  for (let r = 0; r < rows; r++) {
    const rowArr = []
    for (let c = 0; c < cols; c++) {
      const isRowWin = r === winningRow
      const name = isRowWin ? winningName : getRandomName()
      rowArr.push(makeCell(name, isRowWin))
    }
    grid.push(rowArr)
  }

  const queue = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].isWin) {
        queue.push({ r, c })
      }
    }
  }

  const dirs = [
    { dr: 1, dc: 0 },
    { dr: -1, dc: 0 },
    { dr: 0, dc: 1 },
    { dr: 0, dc: -1 }
  ]

  while (queue.length > 0) {
    const current = queue.shift()
    const cell = grid[current.r][current.c]

    for (const { dr, dc } of dirs) {
      const nr = current.r + dr
      const nc = current.c + dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue

      const neighbor = grid[nr][nc]
      if (!neighbor.isWin && neighbor.name === cell.name) {
        neighbor.isWin = true
        queue.push({ r: nr, c: nc })
      }
    }
  }

  const result = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = grid[r][c]
      if (cell.isWin) {
        cell.winDelay = Math.floor(Math.random() * 180)
      } else {
        cell.winDelay = 0
      }
      result.push(cell)
    }
  }

  return result
}

const cells = useState('slot-cells', () => createRandomGrid())

const phase = ref('show')
const isAnimating = ref(false)

const startedHideCols = ref([])
const startedShowCols = ref([])

const nextWinningGrid = ref(createWinningGrid())

// timings
const columnDurationMs = 400
const overlapFactor = 0.25
const startOffsetMs = computed(() => columnDurationMs * overlapFactor)

const initialDelayMs = 1400

const isHideColActive = (col) => startedHideCols.value.includes(col)
const isShowColActive = (col) => startedShowCols.value.includes(col)

const resetAnimationState = () => {
  phase.value = 'idle'
  startedHideCols.value = []
  startedShowCols.value = []
}

const startHideAnimation = () => {
  phase.value = 'hide'
  startedHideCols.value = []
  startedShowCols.value = []

  for (let col = 0; col < cols; col++) {
    setTimeout(() => {
      startedHideCols.value = [...startedHideCols.value, col]

      if (col === cols - 1) {
        setTimeout(() => {
          cells.value = nextWinningGrid.value
          nextWinningGrid.value = createWinningGrid()
          startShowAnimation()
        }, columnDurationMs)
      }
    }, col * startOffsetMs.value)
  }
}

const startShowAnimation = () => {
  phase.value = 'show'
  startedShowCols.value = []

  for (let col = 0; col < cols; col++) {
    setTimeout(() => {
      startedShowCols.value = [...startedShowCols.value, col]

      if (col === cols - 1) {
        setTimeout(() => {
          phase.value = 'win'
          isAnimating.value = false
        }, columnDurationMs)
      }
    }, col * startOffsetMs.value)
  }
}

const emit = defineEmits(['spin'])

const onSpin = () => {
  if (isAnimating.value) return
  emit('spin')

  isAnimating.value = true
  resetAnimationState()
  startHideAnimation()
}

onMounted(() => {
  isAnimating.value = true
  setTimeout(() => {
    startShowAnimation()
  }, initialDelayMs)
})
</script>

<template>
  <div class="slot-machine">
    <div class="slot-machine__frame">
      <div class="slot-machine__inner">
        <div class="slot-machine__grid">
          <div
            v-for="(cell, index) in cells"
            :key="index"
            class="slot-machine__cell"
          >
            <div class="slot-machine__symbol">
              <img
                :src="cell.src"
                :alt="cell.name"
                :class="[
                  'slot-machine__symbol-image',
                  phase === 'show' && !isShowColActive(index % cols)
                    ? 'slot-machine__symbol-image--pre-show'
                    : '',
                  phase === 'hide' && isHideColActive(index % cols)
                    ? 'slot-machine__symbol-image--hide-active'
                    : '',
                  phase === 'show' && isShowColActive(index % cols)
                    ? 'slot-machine__symbol-image--show-active'
                    : '',
                  cell.isWin ? 'slot-machine__symbol-image--win' : '',
                  phase === 'win' && cell.isWin
                    ? 'slot-machine__symbol-image--win-active'
                    : ''
                ]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <PlayButton @click="onSpin" />
  </div>
</template>

<style scoped lang="scss">
.slot-machine {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  max-width: vmin(380px);
  transform: translate(0, vmin(700px));
  animation: slot-enter 0.8s ease-out 1s forwards;

  @include respond(lg) {
    flex-direction: row;
    // max-width: 744px;
  }

  &__frame {
    position: relative;
    width: 100%;
    transform: translateY(vmin(30px));

    @include respond(lg) {
      transform: unset;
    }

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      margin: auto;
      height: vmin(290px);
      background: url(~/assets/images/border-machine.webp) no-repeat top center / cover;
      pointer-events: none;
      // @include respond(lg) {
      //   height: vmin(302px);
      // }
    }
  }

  &__inner {
    padding: vmin(10px) vmin(11px);
    background: url(~/assets/images/bg-slot.webp) no-repeat center 35%/96% 88%;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    margin-bottom: vmin(10px);
    grid-auto-rows: vmin(58px);
    overflow: hidden;
  }

  &__cell {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__symbol {
    width: 80%;
    height: 80%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__symbol-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    will-change: transform;
    transform-origin: center;
    transform: translateY(0);
  }

  &__symbol-image--pre-show {
    transform: translateY(vmin(-260px));
  }

  &__symbol-image--hide-active {
    animation: slot-hide-col 0.4s cubic-bezier(0.35, 0.01, 0.75, 0.9) forwards;
  }

  &__symbol-image--show-active {
    animation: slot-show-drop 0.4s cubic-bezier(0.2, 0.8, 0.3, 1.02) forwards;
  }

  &__symbol-image--win {
    filter: drop-shadow(0 0 vmin(6px) #ffe66a) contrast(1.05) saturate(1.05);
  }

  &__symbol-image--win-active {
    animation: slot-win-pulse 0.6s ease-out .6s infinite;
  }
}

@keyframes slot-hide-col {
  0% {
    transform: translateY(0);
  }
  25% {
    transform: translateY(vmin(-10px));
  }
  100% {
    transform: translateY(vmin(260px));
  }
}

@keyframes slot-show-drop {
  0% {
    transform: translateY(vmin(-260px));
  }
  100% {
    transform: translateY(0);
  }
}

@keyframes slot-win-pulse {
  0% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
  25% {
    transform: translateY(0) scale(1.08) rotate(-10deg);
  }
  50% {
    transform: translateY(0) scale(1.08) rotate(10deg);
  }
  75% {
    transform: translateY(0) scale(1.04) rotate(-5deg);
  }
  100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

@keyframes slot-enter {
  0% {
    transform: translate(0, vmin(700px));
  }
  40% {
    transform: translate(0, -3%);
  }
  85%,
  100% {
    transform: translate(0, 0);
  }
}
</style>