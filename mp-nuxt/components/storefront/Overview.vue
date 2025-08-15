<!--Landing Page, uses FontAwesome icons-->
<template>
  <div class="flex flex-col items-center justify-center bg-gray-200 p-4">
    <div class="flex justify-around w-full">
      <a href="#" class="text-center p-2 group" @click.prevent="emitChange('2')">
        <p class="group-hover:text-blue-500">Transfers</p>
      </a>
      <a href="#" class="text-center p-2 group" @click.prevent="emitChange('3')">
        <p class="group-hover:text-blue-500">Contacts</p>
      </a>
      <a href="#" class="text-center p-2 group" @click.prevent="emitChange('4')">
        <p class="group-hover:text-blue-500">Prices</p>
      </a>
      <a href="#" class="text-center p-2 group" @click.prevent="emitChange('5')">
        <p class="group-hover:text-blue-500">Labels</p>
      </a>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    //Emits selected index to index.vue
    emitChange(index) {
      this.$emit('update:activeIndex', index);
    }
  }
};
</script>
