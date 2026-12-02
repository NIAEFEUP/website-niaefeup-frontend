<script lang="ts">
  import type { Component } from 'svelte';

  // Inspired by https://github.com/sveltejs/svelte-virtual-list/blob/master/VirtualList.svelte
  type T = $$Generic;

  interface Props {
    items: T[];
    cols: number;
    gap?: 'small' | 'medium' | 'big';
    orientation: 'horizontal' | 'vertical';
    component: Component<{ orientation: 'horizontal' | 'vertical'; data: T }>;
    layout?: 'honeycomb' | 'pyramid';
  }

  let {
    items,
    cols: propcols,
    gap = 'medium',
    orientation,
    component,
    layout = 'honeycomb'
  }: Props = $props();

  let cols = $derived(Math.min(items.length, propcols));
  let isPyramid = $derived(
    layout === 'pyramid' && items.length === 3 && cols === 3 && orientation === 'horizontal'
  );
  let displayItems = $derived(isPyramid ? [items[1], items[0], items[2]] : items);

  let widthRatio = $derived(
    orientation === 'horizontal'
      ? (0.2425 + cols * 0.723) / (0.2425 + propcols * 0.723)
      : (0.5 + cols * 1.005) / (0.5 + propcols * 1.005)
  );

  let gridColumnsStyle = $derived(
    orientation === 'horizontal'
      ? `grid-template-columns: 0.2425fr repeat(${cols}, 0.4805fr 0.2425fr); grid-auto-rows: 0.5fr 0.5fr; width: ${widthRatio * 100}%; margin-inline: auto;`
      : `grid-template-columns: 0.5fr repeat(${cols}, 0.505fr 0.5fr); grid-auto-rows: 0.251fr 0.5fr; width: ${widthRatio * 100}%; margin-inline: auto;`
  );
</script>

<!-- The grid column sizes used are magic numbers that look good with the Hexagon component -->
<ul class="grid gap-{orientation}-{gap}" style={gridColumnsStyle}>
  {#each displayItems as item, index (index)}
    {@const isHorizontal = orientation === 'horizontal'}
    {@const col = index % cols}
    {@const row = (index - col) / cols}
    {@const staggerOffset = isPyramid ? (col + 1) % 2 : col % 2}
    {@const horizontalColStart = 2 * col + 1}
    {@const colStart = horizontalColStart + (isHorizontal ? 0 : row % 2)}
    {@const verticalRowStart = 2 * row + 1}
    {@const rowStart = verticalRowStart + (isHorizontal ? staggerOffset : 0)}
    {@const colEnd = isHorizontal ? 2 * col + 4 : 2 * col + 3 + (row % 2)}
    {@const rowEnd = isHorizontal ? 2 * row + 3 + staggerOffset : 2 * row + 4}

    {@const SvelteComponent = component}
    <li style="grid-column: {colStart} / {colEnd}; grid-row: {rowStart} / {rowEnd}">
      <SvelteComponent {orientation} data={item} />
    </li>
  {/each}
</ul>

<style>
  .gap-horizontal-small {
    column-gap: 1.25rem;
    row-gap: 0.75rem;
  }

  .gap-vertical-small {
    row-gap: 1.25rem;
    column-gap: 0.75rem;
  }

  .gap-horizontal-medium {
    column-gap: 1.75rem;
    row-gap: 1.125rem;
  }

  .gap-vertical-medium {
    row-gap: 1.75rem;
    column-gap: 1.125rem;
  }

  .gap-horizontal-big {
    column-gap: 2.25rem;
    row-gap: 1.5rem;
  }

  .gap-vertical-big {
    row-gap: 2.25rem;
    column-gap: 1.5rem;
  }
</style>
