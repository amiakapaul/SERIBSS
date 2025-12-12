<script setup>
import { ref, onMounted } from 'vue'
import TopNav from '@/components/TopNav.vue'

const isMobile = ref(false)

onMounted(() => {
  const checkDevice = () => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera
    isMobile.value =
      /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent) ||
      window.innerWidth <= 768
  }

  checkDevice()
  window.addEventListener('resize', checkDevice)
})
</script>

<template>
  <div class="min-h-screen">
    <!--  Mobile View -->
    <div v-if="isMobile">
      <TopNav />
      <router-view />
    </div>

 
    <div
      v-else
      class="flex flex-col items-center justify-center min-h-screen text-center text-white px-6"
      style="background: linear-gradient(135deg, #0f172a, #1e3a8a);"
    >
      <!-- Icon -->
      <div
  class="flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-white/10 backdrop-blur-md shadow-lg animate-soft-bounce"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    class="w-14 h-14 text-yellow-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="1.8"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M12 9v4m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
    />
  </svg>
</div>


      <!-- Title -->
      <h1 class="text-3xl font-bold mb-2 tracking-wide">
        Mobile Only Website
      </h1>

      <!-- Message -->
      <p class="text-blue-100 max-w-sm leading-relaxed mb-8">
        The SERIBS FRAGRANCE experience is designed for mobile devices.
        Please access this site from your phone or tablet.
      </p>

     
<a
  href="https://wa.me/2349039570635" 
  target="_blank"
  rel="noopener"
  class="px-6 py-2 bg-white text-blue-700 font-semibold rounded-full shadow-md hover:bg-blue-100 transition"
>
  Chat with Us on WhatsApp
</a>


      <!-- Decorative wave effect -->
      <div
        class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-900/40 to-transparent"
      ></div>
    </div>
  </div>
</template>

<style scoped>

@keyframes soft-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animate-soft-bounce {
  animation: soft-bounce 2s ease-in-out infinite;
}

html,
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}


</style>
