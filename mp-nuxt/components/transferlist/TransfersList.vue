<template>
  <TransferTable v-bind="$attrs">
    <slot />
  </TransferTable>
</template>

<script setup>
import TransferTable from './TransferTable.vue'

defineOptions({
  name: 'TransfersList',
  inheritAttrs: true,
})
</script>
