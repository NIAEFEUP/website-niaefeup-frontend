<script>
  import { onMount } from 'svelte';
  import navItems from './sidebar-items';
  import { page } from '$app/state';

  let currentPage = $derived(page.url.pathname ?? '/');
  const links = navItems
    .filter(({ href }) => href !== '/')
    .map(({ label, href }) => ({ href, label, pageComp: href }));

  let isScrolled = $state(false);
  let y = 0;

  function handleScroll() {
    y = document.body.scrollTop || document.documentElement.scrollTop;
    isScrolled = y > 0;
  }

  onMount(() => {
    // Add scroll listener to the body
    document.body.addEventListener('scroll', handleScroll);

    // Cleanup on unmount
    return () => {
      document.body.removeEventListener('scroll', handleScroll);
    };
  });
</script>

<nav
  class="bg-ni-navbar fixed top-0 z-[60] hidden w-full grid-cols-2 items-center justify-center px-7 py-2 font-raleway text-xs text-white/90 sm:grid sm:text-base"
  class:isScrolled
  aria-label="Barra de navegação"
>
  <div class="flex w-full justify-start">
    <a href="/" class="flex items-center gap-4">
      <img src="/images/ni_logo.png" alt="NIFEUP's logo" width="40" height="40" />
      <span translate="no" class="notranslate">NIFEUP</span>
    </a>
  </div>
  <div class="flex items-center justify-end gap-7">
    {#each links as { href, label, pageComp } (label)}
      {#if currentPage === pageComp || currentPage.startsWith(`${pageComp}/`)}
        <a {href} class="rounded bg-white/90 text-ni-bg p-2" data-testid={label.toLowerCase()}>
          <p class="font-bold">{label}</p>
        </a>
      {:else}
        <a {href} class="rounded">
          <p class="font-bold">{label}</p>
        </a>
      {/if}
    {/each}
  </div>
</nav>

<style>
  .isScrolled {
    box-shadow: 0px 1px 8px rgba(0, 0, 0, 0.12);
  }
</style>
