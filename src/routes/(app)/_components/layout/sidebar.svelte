<script lang="ts">
  import SidebarItems from './sidebar-items';
  import NavItem from './nav-item.svelte';
  import BackgroundHexagon from './background-hexagon.svelte';
  import Icon from '#lib/components/icons/icon.svelte';
  import Icons from '#lib/components/icons/icons.ts';

  let selectedIndex: number | null = $state(null);
  let sidebarClosed = $state(true);
  let width = $state(0);

  $effect(() => {
    width = window.innerWidth;

    const handleResize = () => {
      width = window.innerWidth;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });

  $effect(() => {
    if (width >= 640) {
      sidebarClosed = true;
      document.body.classList.toggle('no-scroll', false);
    }
  });

  function toggleSidebar() {
    sidebarClosed = !sidebarClosed;
    document.body.classList.toggle('no-scroll', !sidebarClosed);
  }
</script>

{#if sidebarClosed}
  <nav
    class="pointer-events-none fixed z-50 grid h-fit w-full grid-cols-[1fr_4em] grid-rows-1 justify-items-center px-2 py-4 text-white"
  >
    <button
      class="pointer-events-auto col-start-2 h-fit w-1/2 sm:invisible"
      onclick={toggleSidebar}
      aria-label="Abrir menu lateral"
    >
      <Icon src={Icons.Bars} color="white" size="31px" />
    </button>
  </nav>
{:else}
  <nav
    class="bg-ni-sidebar fixed inset-0 z-50 grid h-screen w-screen grid-cols-[1fr_4em] grid-rows-[4em_1fr] justify-items-center overflow-scroll px-2 py-4 sm:invisible"
  >
    <BackgroundHexagon position="left" />
    <button
      class="col-start-2 h-fit w-1/2 text-white"
      onclick={toggleSidebar}
      aria-label="Fechar menu lateral"
    >
      <Icon src={Icons.Close} color="white" size="31px" />
    </button>
    <ul
      class="col-span-2 col-start-1 flex w-full flex-col items-start gap-10 pt-12 font-source-code text-3xl text-white"
    >
      {#each SidebarItems as item, i (i)}
        <NavItem selected={selectedIndex === i}>
          <a
            href={item.href}
            onclick={() => {
              selectedIndex = i;
              toggleSidebar();
            }}>{item.label}</a
          >
        </NavItem>
      {/each}
    </ul>
  </nav>
{/if}

<style>
  :global(.no-scroll) {
    overflow: hidden;
  }
</style>
