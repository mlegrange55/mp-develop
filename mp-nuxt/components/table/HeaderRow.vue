<!--Base Header row, applies padding on first index and receives column headings-->
<template>
  <th
    class="py-4"
    :class="{'pl-4': isFirst}"
  >
    {{column}}
  </th>
</template>

<script>

export default {
  props: {
    column: String,
    isFirst: Boolean
  }
}
</script>
