<!--User bar with sign out option-->
<template>
  <div class="bg-white p-4 flex justify-end items-center">
    <div class="relative">
      <!--Dropdown toggled on either click-->
      <span @click="toggleDropdown" class="cursor-pointer">{{ user }}</span>
      <button @click="toggleDropdown" class="ml-2 focus:outline-none">▼</button>
      <div v-if="dropdownOpen" class="absolute right-0 w-40 bg-white shadow-md mt-2">
        <ul class="text-gray-700">
          <li>
            <a href="#" class="block px-4 py-2 hover:bg-gray-100" @click="signOut">Sign out</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'user-bar',
  props: {
    dropdownOpen: Boolean,
    signOut: Function,
    toggleDropdown: Function,
    user: String
  }
}
</script>
