<script lang="ts">
  import type { PageData } from './$types';
  import Button from '@/lib/components/buttons/button.svelte';
  import type { Project } from '@/types/project';
  import ProjectCarousel from './_components/project-carousel.svelte';

  let { data }: { data: PageData } = $props();

  let projects: Project[] = $derived(data.projects);
  let hasPerms: boolean = $derived(data.hasPerms);
</script>

<section>
  <div class="flex w-full flex-col items-center">
    <h1 class="my-2 text-center font-source-code text-xl text-white md:my-4 md:text-3xl">
      &lt&nbsp<strong>Projetos</strong>&nbsp/&gt
    </h1>
    <p class="max-w-md px-4 text-center text-white/90">
     Descobre as ferramentas e plataformas que desenvolvemos para gerir a vida académica!
    </p>
    {#if hasPerms}
      <div class="my-3 flex w-5/6 justify-end">
        <a href="/projects/create">
          <Button color="secondary" hoverColor="red" width="medium" text="Novo Projeto"></Button>
        </a>
      </div>
    {/if}

   <div class="mt-6 flex w-full flex-col items-center">
      <ProjectCarousel {projects} />
    </div>
  </div>
</section>
