<!--Only appears if global error occurs-->
<template>
  <div v-if="globalError" class="fixed bottom-0 right-0 m-4 p-8 bg-white rounded shadow-md z-1000">
    <h2 class="text-xl font-bold italic mb-4 text-black text-left">An Error Occurred</h2>
    <p class="mb-4 text-red-500 text-left">{{ globalError }}</p>
    <div class="text-center">
      <el-button type="primary" @click="clearError" class="custom-submit-button">Dismiss</el-button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex';

export default {
  computed: {
    ...mapGetters(['getGlobalError']),
  },
  methods: {
    ...mapMutations({
      clearGlobalError: 'clearGlobalError'
    }),
    clearError() {
      this.clearGlobalError();
    },
  },
  data() {
    return {
      globalError: null,
    };
  },
  //Sets local error to be global value
  watch: {
    getGlobalError(newVal) {
      this.globalError = newVal;
    },
  },
};
</script>
