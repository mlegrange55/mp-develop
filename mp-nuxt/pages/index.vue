<!-- vue -->
<!--Index page, which loads up list components on change-->
<template>
  <div class="flex flex-col justify-center items-center w-full">
    <!--Nav Bar-->
    <border-wrapper>
      <nav-bar
        :activeIndex="activeIndex"
        @update:activeIndex="updateActiveIndex"
      />
    </border-wrapper>

    <!--Main component-->
    <component
      :is="currentComponent"
      @update:activeIndex="updateActiveIndex"
    />

    <notification-popup ref="notificationPopup" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, type Ref } from 'vue'
import NavBar from '@/components/storefront/NavBar.vue'
import BorderWrapper from '@/components/storefront/BorderWrapper.vue'
import NotificationPopup from '@/components/storefront/NotificationPopup.vue'

// ✅ Import your page components
import Overview from '@/components/storefront/Overview.vue'
import TransfersList from '@/components/transferlist/TransfersList.vue'

const activeIndex: Ref<string> = ref('1')
//const notificationPopup = ref<InstanceType<typeof NotificationPopup> | null>(null)

const currentComponent = computed(() => {
  switch (activeIndex.value) {
    case '1':
      return Overview
    case '2':
      return TransfersList
    case '3':
      return TransfersList
    case '4':
      return TransfersList
    case '5':
      return TransfersList
    default:
      return Overview
  }
})

function updateActiveIndex(newIndex: string) {
  activeIndex.value = newIndex
}
</script>
