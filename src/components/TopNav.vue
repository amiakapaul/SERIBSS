<template>
  <div class="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4">
    
    <!-- Sidebar Trigger -->
    <div class="navbar-start">
      <button @click="open = true" aria-label="Open menu"
              class="btn btn-ghost btn-circle">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      </button>
    </div>

    <!-- Center Branding -->
    <div class="navbar-center">
      <router-link to="/" class="text-xl font-bold tracking-wide">
        SERIBS FRAGRANCE
      </router-link>
    </div>

    <!-- Right Icons -->
    <div class="navbar-end gap-x-2">
      <router-link to="/Cart">
        <button class="btn btn-ghost btn-circle">
          <i class="fas fa-shopping-cart text-xl"></i>
        </button>
      </router-link>

      <router-link to="/User">
        <button class="btn btn-ghost btn-circle">
          <i class="fas fa-user text-xl"></i>
        </button>
      </router-link>
    </div>

    <!-- Click overlay -->
    <div v-if="open" @click="open = false"
         class="fixed inset-0 bg-black/40 z-40"></div>

    <!-- SOLID SIDEBAR -->
    <div :class="open ? 'translate-x-0' : '-translate-x-full'"
         class="fixed left-0 top-0 h-full w-72 z-50 bg-white shadow-xl
                border-r border-gray-200
                transform transition-all duration-300 ease-in-out">
      
      <!-- Sidebar Header -->
      <div class="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-xl font-bold tracking-wide text-gray-900">MENU</h2>
        <button @click="open = false"
                class="btn btn-ghost btn-sm text-red-500 hover:text-gray-900">
          ✕
        </button>
      </div>

      <!-- Menu -->
      <ul class="p-4 space-y-3 text-lg">

         <li>
          <router-link to="/"
            class="block px-4 py-3 rounded-lg text-gray-700 
                   hover:bg-blue-900 hover:text-white duration-200">
            HOME
          </router-link>
         </li>

         <li>
          <router-link to="/men"
            class="block px-4 py-3 rounded-lg text-gray-700
                   hover:bg-blue-900 hover:text-white duration-200">
            MEN
          </router-link>
         </li>

         <li>
          <router-link to="/women"
            class="block px-4 py-3 rounded-lg text-gray-700
                   hover:bg-blue-900 hover:text-white duration-200">
            WOMEN
          </router-link>
         </li>

         <li>
          <router-link to="/bestsellers"
            class="block px-4 py-3 rounded-lg text-gray-700
                   hover:bg-blue-900 hover:text-white duration-200">
            BEST SELLERS
          </router-link>
         </li>

         <li>
          <router-link to="/bodysprays"
            class="block px-4 py-3 rounded-lg text-gray-700
                   hover:bg-blue-900 hover:text-white duration-200">
            BODY SPRAYS
          </router-link>
         </li>

         <li>

          <hr class="border-t border-gray-700 my-8">

          <router-link to="/Settings"
            class="block px-4 py-3 mt-40 rounded-lg text-gray-700
                   hover:bg-blue-900 hover:text-white duration-200">
            SETTINGS
          </router-link>
         </li>
        
      </ul>
    </div>

 

  </div>
</template>

<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>
