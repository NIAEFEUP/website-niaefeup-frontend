<script lang="ts">
  import Hexagon from '@/lib/components/hexagons/hexagon.svelte';
  import type { Event } from '@/types/event.ts';

  interface Props {
    data: Event;
    orientation?: 'horizontal' | 'vertical';
  }

  let { data: event, orientation = 'vertical' }: Props = $props();

  const parseDate = (d: string | Date): Date => {
    if (d instanceof Date) return d;
    const match = d.match(/^(\d{2})-(\d{2})-(\d{4}) (\d{2}):(\d{2})$/);
    if (match) {
      const [, day, month, year, hour, minute] = match;
      return new Date(`${year}-${month}-${day}T${hour}:${minute}`);
    }
    return new Date(d.replace(' ', 'T'));
  };

  const getDateDisplay = (): string => {
    if (!event.dateInterval?.startDate || !event.dateInterval?.endDate) return '';
    if (event.dateInterval.startDate === 'TBD') return '';
    const start = parseDate(event.dateInterval.startDate);
    const end = parseDate(event.dateInterval.endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return '';

    const fmt = (d: Date) =>
      d
        .toLocaleDateString('pt', { day: 'numeric', month: 'short' })
        .replace(/\./g, '')
        .replace(/ de /g, ' ');

    const sameDay = start.toDateString() === end.toDateString();
    return sameDay ? fmt(start) : `${fmt(start)} – ${fmt(end)}`;
  };

  const dateDisplay = $derived(getDateDisplay());
</script>

<div
  class="event-tile relative h-full w-full transition-[transform,filter] duration-500 ease-out motion-reduce:transition-none"
  style="transform: translate(var(--fisheye-x, 0px), var(--fisheye-y, 0px)) scale(var(--fisheye-scale, 1)); filter: brightness(var(--fisheye-brightness, 1));"
>
  <Hexagon {orientation}>
    <div
      class="group relative box-content flex h-full w-full justify-center overflow-hidden md:shadow-black/[.58] md:text-shadow"
      data-testid="event-hexagon"
    >
      <div class="relative z-20 flex w-full flex-col justify-center">
        <p
          class="mx-auto max-w-[85%] text-center text-sm font-semibold break-words text-gray-100 md:text-base lg:text-lg xl:text-xl"
        >
          {#if event.title.startsWith('SINF ')}
            <span translate="no" class="notranslate inline-block">SINF</span
            >&nbsp;{event.title.slice(5)}
          {:else}
            {event.title}
          {/if}
        </p>

        {#if dateDisplay || event.location}
          <!-- Collapsed until hover on devices with a mouse (tablets and phones always show it); as it opens the centered title moves up -->
          <div
            class="grid transition-[grid-template-rows] duration-400 ease-out motion-reduce:transition-none can-hover:grid-rows-[0fr] can-hover:group-hover:grid-rows-[1fr]"
          >
            <div
              class="min-h-0 overflow-hidden transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none can-hover:translate-y-2 can-hover:opacity-0 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100 can-hover:group-hover:delay-100"
            >
              <div
                class="mx-auto mt-1.5 flex max-w-[75%] flex-col items-center gap-0.5 text-gray-100"
              >
                {#if dateDisplay}
                  <p class="w-full truncate text-center text-xs md:text-sm lg:text-base">
                    {dateDisplay}
                  </p>
                {/if}
                {#if event.location}
                  <p class="w-full truncate text-center text-xs opacity-80" title={event.location}>
                    {event.location}
                  </p>
                {/if}
              </div>
            </div>
          </div>
        {/if}
      </div>
      <div class="absolute inset-0 z-10 h-full w-full bg-vivid-red-950/62 text-lg"></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 z-15 bg-linear-to-t from-ni-bg/100 via-ni-bg/70 to-transparent transition-transform duration-400 ease-out can-hover:translate-y-full can-hover:group-hover:translate-y-0"
      ></div>
      <img
        src={event.image || '/images/ni_logo.png'}
        alt="Miniatura do evento"
        class="absolute inset-0 z-0 h-full w-full object-cover"
      />
    </div>
    <div class="absolute inset-0 z-10 h-full w-full bg-vivid-red-950/62 text-lg"></div>
    <enhanced:img
      src={event.image || '/images/ni_logo.png'}
      alt="Miniatura do evento"
      class="absolute inset-0 z-0 h-full w-full object-cover"
    />
  </Hexagon>
</div>
