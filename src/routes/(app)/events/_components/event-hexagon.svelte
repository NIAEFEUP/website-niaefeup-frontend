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
    const dateOnly = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (dateOnly) {
      const [, year, month, day] = dateOnly;
      return new Date(Number(year), Number(month) - 1, Number(day));
    }
    const match = d.match(/^(\d{2})-(\d{2})-(\d{4}) (\d{2}):(\d{2})$/);
    if (match) {
      const [, day, month, year, hour, minute] = match;
      return new Date(`${year}-${month}-${day}T${hour}:${minute}`);
    }
    return new Date(d.replace(' ', 'T'));
  };

  const isSameDay = (a: Date, b: Date): boolean =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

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

    return isSameDay(start, end) ? fmt(start) : `${fmt(start)} - ${fmt(end)}`;
  };
</script>

<Hexagon {orientation}>
  <div
    class="group relative box-content flex h-full w-full justify-center md:shadow-black/[.58] md:text-shadow"
    data-testid="event-hexagon"
  >
    <div class="flex w-full flex-col content-center justify-center">
      {#if getDateDisplay()}
        <p
          class="z-20 mx-auto w-full max-w-[80%] overflow-hidden text-ellipsis whitespace-nowrap text-center text-xs text-gray-100 sm:text-xs md:text-sm lg:text-base xl:text-lg"
        >
          {getDateDisplay()}
        </p>
      {/if}

      <div class="relative z-20 my-1.5 w-full">
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -inset-1 opacity-100 transition-opacity duration-100 ease-out sm:opacity-0 sm:group-hover:opacity-100"
        >
          <span class="absolute inset-0 border-2 border-taupe-200"></span>
          <span class="absolute inset-1 bg-taupe-200"></span>
        </div>
        <p
          class="relative break-words text-center text-sm font-semibold text-rose-950 sm:text-sm sm:text-gray-100 sm:group-hover:text-rose-950 sm:group-hover:text-shadow-none md:text-base lg:text-lg xl:text-xl"
        >
          {#if event.title.startsWith('SINF ')}
            <span translate="no" class="notranslate inline-block">SINF</span
            >&nbsp;{event.title.slice(5)}
          {:else}
            {event.title}
          {/if}
        </p>
      </div>

      {#if event.location}
        <p
          class="z-20 mx-auto w-full max-w-[80%] truncate text-center text-xs text-gray-100"
          title={event.location}
        >
          {event.location}
        </p>
      {/if}
    </div>
    {#if event.image}
      <img
        src={event.image}
        alt="Miniatura do evento"
        class="absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 z-10 h-full w-full bg-vivid-red-950/62 text-lg"></div>
    {:else}
      <div class="absolute inset-0 z-0 h-full w-full bg-ni-navbar"></div>
    {/if}
  </div>
</Hexagon>
