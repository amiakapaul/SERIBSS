<template>
  <div class="carousel w-full max-w-screen-lg mx-auto">
    <!-- Slide 1 -->
    <div id="slide1" class="carousel-item relative w-full overflow-hidden ">
     <img src="@/assets/seribsLogo.jpeg" class="w-full  shadow-lg" />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a href="#slide4" class="btn btn-circle">❮</a>
        <a href="#slide2" class="btn btn-circle">❯</a>
      </div>
    </div>

    <!-- Slide 2 -->
    <div id="slide2" class="carousel-item relative w-full overflow-hidden ">
      <img src="@/assets/slide1.jpg" class="w-full shadow-lg" />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a href="#slide1" class="btn btn-circle">❮</a>
        <a href="#slide3" class="btn btn-circle">❯</a>
      </div>
    </div>

    <!-- Slide 3 -->
    <div id="slide3" class="carousel-item relative w-full overflow-hidden">
      <img src="@/assets/slide2.png" class="w-full shadow-lg" />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a href="#slide2" class="btn btn-circle">❮</a>
        <a href="#slide4" class="btn btn-circle">❯</a>
      </div>
    </div>

    <!-- Slide 4 -->
    <div id="slide4" class="carousel-item relative w-full overflow-hidden ">
      <img src="@/assets/slide4.png" class="w-full shadow-lg" />
      <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a href="#slide3" class="btn btn-circle">❮</a>
        <a href="#slide1" class="btn btn-circle">❯</a>
      </div>
    </div>
  </div>





 <div class="mt-16 text-center animate-fadeIn">
  <h1 class="text-3xl font-extrabold tracking-wide text-dark-blue-900">
    BEST SELLERS
  </h1>
  <p class="mt-2 text-black text-base">
    These products have been surveyed as the most sold fragrances <br />
    in <span class="font-semibold text-gray-800">Seribs Fragrances</span>
  </p>>
  <div class="carousel mt-10 w-80 rounded-xl">
  <div id="item1" class="carousel-item w-full">
    <img
      src="../assets/24k.jpg"
      class="w-full" />
  </div>
  <div id="item2" class="carousel-item w-full">
    <img
      src="../assets/body sprays.jpg"
      class="w-full" />
  </div>
  <div id="item3" class="carousel-item w-full">
    <img
      src="../assets/khamrah30ml.jpg"
      class="w-full" />
  </div>
  <div id="item4" class="carousel-item w-full">
    <img
      src="../assets/pencil perfume.jpg"
      class="w-full" />
  </div>
</div>
<div class="flex w-full justify-center gap-2 py-2 ">
  <a href="#item1" class="btn btn-m">1</a>
  <a href="#item2" class="btn btn-m">2</a>
  <a href="#item3" class="btn btn-m">3</a>
  <a href="#item4" class="btn btn-m">4</a>
</div>
 </div>

 <div class="text-center py-6 mx-8">
  <h1 class="text-xl font-bold text-red-800">SHOP BY CATEGORIES</h1>
</div>

<div class="flex justify-center mt-10">
  <div class="relative h-[40vh] w-[90%] max-w-xl rounded-xl overflow-hidden shadow-xl">
    
    <img
      src="../assets/manscart.jpg"
      class="absolute inset-0 w-full h-full object-cover brightness-50"
    />

    <div class="relative flex items-center justify-center h-full text-center text-white px-4">
      <div>
        <h1 class="text-4xl font-bold mb-4">MALE FRAGRANCES</h1>

        <a href="../views/MenUi.vue">
          <button
            class="btn btn-primary btn-sm hover:text-yellow-500 hover:scale-105 duration-300"
          >
            ORDER NOW
          </button>
        </a>
      </div>
    </div>

    
  </div>
</div>

<div class="flex justify-center mt-10">
  <div class="relative h-[40vh] w-[90%] max-w-xl rounded-xl overflow-hidden shadow-xl">
    
    <img
      src="../assets/womancart.jpg"
      class="absolute inset-0 w-full h-full object-cover brightness-50"
    />

    <div class="relative flex items-center justify-center h-full text-center text-white px-4">
      <div>
        <h1 class="text-4xl font-bold mb-4">FEMALE FRAGRANCES</h1>

        <a href="../views/WomenUi.vue">
          <button
            class="btn btn-primary btn-sm hover:text-yellow-500 hover:scale-105 duration-300"
          >
            ORDER NOW
          </button>
        </a>
      </div>
    </div>

    
  </div>
</div>

<div class="flex justify-center mt-10">
  <div class="relative h-[40vh] w-[90%] max-w-xl rounded-xl overflow-hidden shadow-xl">
    
    <img
      src="../assets/bodyspraybg.jpg"
      class="absolute inset-0 w-full h-full object-cover brightness-50"
    />

    <div class="relative flex items-center justify-center h-full text-center text-white px-4">
      <div>
        <h1 class="text-4xl font-bold mb-4">BODY SPRAYS <br>& <br> OILS</h1>

        <a href="../views/BodySprays.vue">
          <button
            class="btn btn-primary btn-sm hover:text-yellow-500 hover:scale-105 duration-300"
          >
            ORDER NOW
          </button>
        </a>
      </div>
    </div>

    
  </div>
</div>

<div class="flex justify-center mt-10">
  <div class="relative h-[40vh] w-[90%] max-w-xl rounded-xl overflow-hidden shadow-xl">
    
    <img
      src="../assets/miniperfume.jpg"
      class="absolute inset-0 w-full h-full object-cover brightness-50"
    />

    <div class="relative flex items-center justify-center h-full text-center text-white px-4">
      <div>
        <h1 class="text-4xl font-bold mb-4">MINI FRAGRANCES</h1>

        <a href="../views/MiniPerfumes.vue">
          <button
            class="btn btn-primary btn-sm hover:text-yellow-500 hover:scale-105 duration-300"
          >
            ORDER NOW
          </button>
        </a>
      </div>
    </div>

    
  </div>
</div>

<div class="mt-16 bg-blue-900 text-white py-12 px-6 rounded-2xl mx-5 ">
  <div class="max-w-3xl mx-auto text-center">
    <h1 class="text-3xl font-bold mb-4">ABOUT US</h1>

    <p class="text-base leading-relaxed">
      At Seribs Fragrance, we are committed to providing luxurious and long-lasting
      fragrances at affordable prices. Our collection is carefully curated to bring you
      the finest perfumes, body sprays, oils, and mini fragrances that suit every
      personality and style.
    </p>

  </div>
</div>

<footer class="mt-20 bg-black text-white py-10 px-6">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

    <!-- Brand / About -->
    <div>
      <h2 class="text-2xl font-bold mb-3">Seribs Fragrance</h2>
      <p class="text-sm leading-relaxed text-gray-300">
        Your No.1 fragrance destination for premium long-lasting scents.
        Discover perfumes, body sprays, oils, and mini fragrances that elevate
        your presence.
      </p>
    </div>

    <!-- Quick Links -->
    <div>
      <h2 class="text-xl font-semibold mb-3">Quick Links</h2>
      <ul class="space-y-2 text-gray-300">
        <li><router-link to="/" class="hover:text-white">Home</router-link></li>
        <li><router-link to="/MenUi" class="hover:text-white">Men</router-link></li>
        <li><router-link to="/WomenUi" class="hover:text-white">Women</router-link></li>
        <li><router-link to="/BestsellersUi" class="hover:text-white">Best Sellers</router-link></li>
        <li><router-link to="/BodySprays" class="hover:text-white">Body Sprays</router-link></li>
      </ul>
    </div>

    <!-- Contact / Social -->
    <div>
      <h2 class="text-xl font-semibold mb-3">Contact Us</h2>

      <p class="text-gray-300">
        📍 Asaba, Nigeria  
      </p>
      <p class="text-gray-300 mt-1">
        📞 +234 90-395-70-635 
      </p>
      <p class="text-gray-300 mt-1">
        📧 seribsfragrance@gmail.com  
      </p>

      <div class="flex gap-4 mt-4">
        <a href="#" class="text-gray-300 hover:text-white text-xl"><i class="fab fa-instagram"></i></a>
        <a href="#" class="text-gray-300 hover:text-white text-xl"><i class="fab fa-facebook"></i></a>
        <a href="#" class="text-gray-300 hover:text-white text-xl"><i class="fab fa-tiktok"></i></a>
      </div>
    </div>

  </div>

  <!-- Bottom -->
  <div class="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
    © 2025 Seribs Fragrance — All Rights Reserved.
  </div>
</footer>



</template>

<script>


import HeroSection from '../components/HeroSection.vue';

export default {
  components: { HeroSection },
  name: 'Carousel',
};
</script>

<style scoped>
.carousel {
  scroll-behavior: smooth;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 0.8s ease-out;
}

</style>
