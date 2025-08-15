<!--Club header-->
<template>
  <div class="flex justify-between items-center pb-4">
    <p>{{ club }}</p>
  </div>
</template>

<script>
export default {
  props: {
    club: {
      type: String
    }
  }
}
</script>
