<script lang="ts">
  import { onMount } from 'svelte';
  import { LoaderCircle } from 'lucide-svelte';
  import {
    type DevicePlatform,
    UNI_APP_STORE_URL,
    UNI_GOOGLE_PLAY_URL,
    detectDevicePlatform,
    getUniStoreUrl
  } from '@/lib/utils/uni-download';

  let platform = $state<'detecting' | DevicePlatform>('detecting');
  let redirectStoreName = $derived(platform === 'ios' ? 'App Store' : 'Google Play');

  const appStore = {
    url: UNI_APP_STORE_URL,
    iconPath: '/api_images/projects/app_store.svg',
    alt: 'Descarregar na App Store'
  } as const;
  const googlePlay = {
    url: UNI_GOOGLE_PLAY_URL,
    iconPath: '/api_images/projects/google_play.svg',
    alt: 'Disponível no Google Play'
  } as const;

  const storeOptions = [appStore, googlePlay] as const;

  onMount(() => {
    const detected = detectDevicePlatform();
    platform = detected;

    const storeUrl = getUniStoreUrl(detected);
    if (storeUrl) {
      window.location.replace(storeUrl);
    }
  });
</script>

<section class="mx-5 min-h-screen pt-12 md:pt-32">
  <header
    class="flex flex-col items-center justify-center gap-6 text-center md:flex-row md:gap-15 md:text-left"
  >
    <img
      src="/api_images/projects/uni_logo.png"
      alt="Logótipo da uni"
      class="h-40 w-40 rounded-2xl border-8 border-white/20 bg-black/25 object-contain p-4 md:h-60 md:w-60"
    />
    <div>
      <h1 translate="no" class="notranslate mb-4 text-3xl font-semibold text-white md:text-6xl">
        uni
      </h1>
      <strong class="text-white md:text-2xl">A UP no teu bolso.</strong>
    </div>
  </header>

  {#if platform === 'detecting'}
    <div class="mt-12 flex items-center justify-center gap-2 text-white/80">
      <LoaderCircle class="h-5 w-5 animate-spin text-rose-300" />
      <span>A detetar o teu dispositivo...</span>
    </div>
  {:else if platform === 'ios' || platform === 'android'}
    <div class="mt-12 flex items-center justify-center gap-2 text-white/80">
      <LoaderCircle class="h-5 w-5 animate-spin text-rose-300" />
      <span>A abrir {redirectStoreName}...</span>
    </div>
  {:else}
    <ul class="mt-16 flex flex-wrap justify-center gap-10">
      {#each storeOptions as store (store.url)}
        <li>
          <a
            href={store.url}
            class="flex h-20 w-30 items-center justify-center overflow-hidden rounded-xl text-white md:h-28 md:w-56"
          >
            <img src={store.iconPath} alt={store.alt} class="object-contain md:h-28 md:w-56" />
          </a>
        </li>
      {/each}
    </ul>
  {/if}
</section>
