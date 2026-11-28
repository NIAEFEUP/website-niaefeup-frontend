<script lang="ts">
  import Icon from '@/lib/components/icons/icon.svelte';
  import Icons from '#lib/components/icons/icons.ts';
  import { copyToClipboard } from '#lib/utils.ts';

  const coords = [
    [1, 1],
    [6, 3],
    [2, 5],
    [10, 6],
    [1, 8],
    [7, 8],
    [9, 2]
  ];
  const lines = [
    [0, 2],
    [2, 1],
    [1, 5],
    [5, 3],
    [2, 4],
    [1, 6],
    [6, 3]
  ];
  let innerWidth = $state(0);
  let coefficient = 8;
  let iconSize = 8;

  const socials = [
    { url: 'https://www.instagram.com/ni.feup/', icon: Icons.Instagram, label: 'Instagram' },
    { url: 'https://github.com/NIAEFEUP', icon: Icons.Github, label: 'Github' },
    { url: 'https://www.facebook.com/NIAEFEUP', icon: Icons.Facebook, label: 'Facebook' },
    { url: 'ni@aefeup.pt', icon: Icons.Mail, label: 'Email' },
    { url: 'https://www.linkedin.com/company/nifeup', icon: Icons.Linkedin, label: 'Linkedin' },
    { url: 'https://twitter.com/nifeup', icon: Icons.Twitter, label: 'Twitter' },
    { url: 'https://www.tiktok.com/@ni.feup', icon: Icons.TikTok, label: 'TikTok' }
  ];
</script>

<svelte:window bind:innerWidth />

<svg style="height: 40dvh; min-width: 35dvw" viewBox="0 0 87 80" xmlns="http://www.w3.org/2000/svg">
  <!-- Draw graph edges. -->
  {#each lines as line, i (i)}
    <line
      x1={coords[line[0]][0] * coefficient}
      y1={coords[line[0]][1] * coefficient}
      x2={coords[line[1]][0] * coefficient}
      y2={coords[line[1]][1] * coefficient}
      class="stroke-vivid-red-900"
    />
  {/each}

  <!-- Draw graph nodes. -->
  {#each coords as coord, index (index)}
    <foreignObject
      x={coord[0] * coefficient - (iconSize + 2) / 2}
      y={coord[1] * coefficient - (iconSize + 2) / 2}
      width={iconSize + 2}
      height={iconSize + 2}
    >
      {#if socials[index].url.startsWith('https')}
        <div class="flex h-full w-full items-center justify-center rounded bg-white/30">
          <Icon
            src={socials[index].icon}
            color="white"
            size="{iconSize.toString()}px"
            href={socials[index].url}
            ariaLabel={socials[index].label}
          />
        </div>
      {:else}
        <div
          class="flex h-full w-full items-center justify-center rounded bg-white/30"
          onclick={() => copyToClipboard(socials[index].url)}
          onkeydown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault(); // Prevent scrolling on space
              copyToClipboard(socials[index].url);
            }
          }}
          role="button"
          tabindex="0"
          aria-label="Copiar email"
        >
          <Icon src={socials[index].icon} color="white" size="{iconSize.toString()}px" />
        </div>
      {/if}
    </foreignObject>
  {/each}
</svg>
