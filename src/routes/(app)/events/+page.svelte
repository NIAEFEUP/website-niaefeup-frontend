<script lang="ts">
  import type { PageData } from './$types';
  import HexagonTile from './_components/event-hexagon.svelte';
  import Button from '@/lib/components/buttons/button.svelte';
  import type { Event } from '@/types/event';
  import HexagonGrid from '@/lib/components/hexagons/hexagon-grid.svelte';
  import { fisheye } from '@/lib/actions/fisheye';

  let { data }: { data: PageData } = $props();

  const hasPerms: boolean = $derived(data.hasPerms);
  const events: Event[] = $derived(data.events);
</script>

<svelte:head>
  <title>Eventos e Workshops | NIFEUP</title>
  <meta
    name="description"
    content="Workshops, palestras, hackathons e outras atividades organizadas pelo NIFEUP para os estudantes de Engenharia Informática da FEUP."
  />
  <meta property="og:title" content="Eventos e Workshops | NIFEUP" />
  <meta
    property="og:description"
    content="Workshops, palestras, hackathons e outras atividades organizadas pelo NIFEUP para os estudantes de Engenharia Informática da FEUP."
  />
  <meta property="og:image" content="https://nifeup.com/images/og_preview.png" />
  <meta name="twitter:title" content="Eventos e Workshops | NIFEUP" />
  <meta
    name="twitter:description"
    content="Workshops, palestras, hackathons e outras atividades organizadas pelo NIFEUP para os estudantes de Engenharia Informática da FEUP."
  />
  <meta name="twitter:image" content="https://nifeup.com/images/og_preview.png" />
</svelte:head>

<section>
  <div class="flex w-full flex-col items-center">
    <h1 class="my-2 text-center font-source-code text-xl text-white md:my-4 md:text-3xl">
      <span>&lt;</span> <strong>Eventos</strong> <span>/&gt;</span>
    </h1>

    {#if hasPerms}
      <div class="my-8 flex w-5/6 justify-end sm:my-6 md:my-6 lg:mb-12 xl:mb-12 2xl:mb-12">
        <a href="/events/create">
          <Button color="secondary" hoverColor="red" width="small" text="Novo Evento" />
        </a>
      </div>
    {/if}

    <div class="w-full max-w-7xl px-4 md:pt-10 md:px-20 lg:px-16">
      {#if events.length === 0}
        <div class="py-12 text-center">
          <p class="text-gray-400">Nenhum evento encontrado</p>
        </div>
      {:else}
        <div class="w-full md:hidden">
          <HexagonGrid
            items={events}
            cols={1}
            orientation="vertical"
            gap="medium"
            component={HexagonTile}
          />
        </div>

        <div class="hidden w-full md:block" use:fisheye={{ selector: '.event-tile' }}>
          <HexagonGrid
            items={events}
            cols={4}
            orientation="vertical"
            gap="medium"
            component={HexagonTile}
          />
        </div>
      {/if}
    </div>
  </div>
</section>
