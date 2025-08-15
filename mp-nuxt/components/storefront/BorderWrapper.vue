<!--Keeps border separate and not required on every component-->
<template>
  <div class="border border-gray-300 w-full">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: "BorderWrapper"
}
</script>
