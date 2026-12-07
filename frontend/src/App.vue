<script setup>
import { ref } from 'vue';
import AppSidebar from './components/AppSidebar.vue';
import AppIcon from './components/AppIcon.vue';
import ToastContainer from './components/ToastContainer.vue';

const drawerOpen = ref(false); // mobile / tablet sidebar
</script>

<template>
  <div class="min-h-screen lg:pl-64">
    <!-- Desktop sidebar -->
    <aside class="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white lg:block">
      <AppSidebar />
    </aside>

    <!-- Mobile top bar -->
    <header class="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
      <button class="rounded-md p-1.5 text-slate-600 hover:bg-slate-100" aria-label="Open menu" @click="drawerOpen = true">
        <AppIcon name="menu" :size="22" />
      </button>
      <span class="font-semibold text-slate-900">Notes</span>
    </header>

    <!-- Mobile drawer -->
    <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div v-if="drawerOpen" class="fixed inset-0 z-40 lg:hidden">
        <div class="absolute inset-0 bg-slate-900/40" @click="drawerOpen = false"></div>
        <aside class="absolute inset-y-0 left-0 w-64 bg-white shadow-xl">
          <AppSidebar @navigate="drawerOpen = false" />
        </aside>
      </div>
    </Transition>

    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <router-view :key="$route.fullPath" />
    </main>

    <ToastContainer />
  </div>
</template> 
