<script lang="ts">
  import TeamMemberHexagon from './team-member-hexagon.svelte';
  import HexagonGrid from '#lib/components/hexagons/hexagon-grid.svelte';
  import type { TeamMember } from '@/types/team-member';

  interface Props {
    section: { name: string; accounts: TeamMember[] };
    cols: number;
    gap?: 'small' | undefined;
    showTitle?: boolean;
    onSelectMember?: (
      member: TeamMember,
      origin?: { x: number; y: number; width: number; height: number },
      originEl?: HTMLElement
    ) => void;
  }

  let { section, cols, gap, showTitle = false, onSelectMember }: Props = $props();
</script>

{#if section.accounts.length > 0}
  {#if showTitle}
    <h2 class="mb-10 mt-12 text-center text-lg font-bold md:text-2xl">
      {section.name}
    </h2>
  {/if}
  <div class={showTitle ? 'mx-auto w-full max-w-5xl' : 'mx-auto w-full max-w-md'}>
    <HexagonGrid
      items={section.accounts}
      {cols}
      orientation="horizontal"
      component={TeamMemberHexagon}
      {gap}
      {onSelectMember}
    />
  </div>
{/if}
