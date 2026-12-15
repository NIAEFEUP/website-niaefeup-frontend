<script lang="ts">
  import type { Project } from '@/types/project';
  import ProjectTile from './project-tile.svelte';
  import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';
  import { cubicInOut } from 'svelte/easing';

  let { projects, interval = 3000 }: { projects: Project[]; interval?: number } = $props();

  let current = $state(0);
  let paused = $state(false);

 
  const slide = { duration: 500, easing: cubicInOut };

  let others = $derived(
    Array.from(
      { length: Math.min(3, projects.length - 1) },
      (_, k) => projects[(current + 1 + k) % projects.length]
    )
  );


  $effect(() => {
    if (paused || projects.length < 2) return;

    const timer = setInterval(() => {
      current = (current + 1) % projects.length;
    }, interval);

    return () => clearInterval(timer);
  });
</script>

{#if projects.length > 0}

  <div
    class="w-full max-w-2xl px-4"
    role="region"
    aria-label="Projeto em destaque"
    onmouseenter={() => (paused = true)}
    onmouseleave={() => (paused = false)}
  >
    <div class="relative aspect-[2.05/1] w-full overflow-hidden rounded-2xl">
      {#each projects as project, i (project.slug)}
        <img
          src={project.thumbnail || project.image}
          alt={project.title}
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500
                 {i === current ? 'opacity-100' : 'opacity-0'}"
        />
      {/each}
    </div>

    <h2 class="mt-3 text-center text-xl text-white md:text-xl">
      <strong>{projects[current].title}</strong> - {projects[current].slogan}
    </h2>
  </div>


  <div
  class="relative mt-6 flex w-full max-w-4xl flex-col gap-5 overflow-x-clip px-4 sm:px-6 md:grid md:grid-cols-3 md:gap-8"
  role="group"
  aria-label="Outros projetos"
  onmouseenter={() => (paused = true)}
  onmouseleave={() => (paused = false)}
  >
    {#each others as project (project.slug)}
      <div
      class="flex min-w-0 flex-col"
      animate:flip={slide}
      in:fly={{ x: '115%', ...slide }}
      out:fly={{ x: '-115%', ...slide }}
      >
      <ProjectTile {project} isOdd={projects.indexOf(project) % 2 === 1} />
      </div>

    {/each}
  </div>
{/if}