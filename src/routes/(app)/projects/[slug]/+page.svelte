<script lang="ts">
  import { Download } from 'lucide-svelte';
  import type { PageData } from './$types';
  import type { Project } from '@/types/project';
  import EditButton from '#lib/components/buttons/edit-button.svelte';
  import Icon from '#lib/components/icons/icon.svelte';
  import Icons from '#lib/components/icons/icons.ts';
  import { jsonLdScript, projectJsonLd } from '@/lib/seo/json-ld';
  import { UNI_SMART_LINK_PATH } from '@/lib/utils/uni-download';

  let { data }: { data: PageData } = $props();

  let project: Project = $derived(data.project);
  let hasPerms: boolean = $derived(data.hasPerms);

  let screenSizeThreshold = 768;
  let windowWidth: number = $state(0);
</script>

<svelte:window bind:innerWidth={windowWidth} />

<svelte:head>
  {#if project}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD from our project data, `<` escaped -->
    {@html jsonLdScript(projectJsonLd(project))}
  {/if}
</svelte:head>

{#if project}
  <section class="mx-5 min-h-screen pt-12 md:pt-32">
    {#if hasPerms}
      <div class="my-4 flex justify-end md:my-8 md:w-5/6">
        <EditButton size="small" link="/projects/{project.slug}/edit" />
      </div>
    {/if}
    <header class="flex flex-col md:flex-row justify-center gap-15">
      <img
        src={project.image}
        alt="{project.title}'s image"
        class="h-60 w-60 mx-auto object-cover md:mx-0 rounded-2xl border-[3vw] border-solid border-white/20 order-2 md:order-1 md:w-1/5 md:max-w-md md:border-[2vw]"
      />
      <div class="my-auto flex flex-col items-center order-2 md:items-start md:order-1">
        <h1 translate="no" class="notranslate mb-4 text-3xl font-semibold text-white md:text-6xl">
          {project.title}
        </h1>
        <div class="flex w-full justify-around md:justify-start">
          <Icon
            src={Icons.Github}
            href={project.github}
            size={windowWidth < screenSizeThreshold ? '38px' : '64px'}
          />
        </div>
      </div>
    </header>

    <div class="mt-10 text-center md:mt-28">
      <strong class="text-white md:text-2xl">{project.slogan}</strong>
    </div>

    {#if project.slug === 'uni'}
      <div class="mt-16 flex justify-center">
        <a
          href={UNI_SMART_LINK_PATH}
          class="group inline-flex items-center gap-3 rounded-lg border border-white/15 bg-[#521015] px-7 py-4 font-raleway text-lg font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#62141a] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0 active:scale-[0.98]"
        >
          <span>Download uni</span>
          <Download class="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>
      </div>
    {:else if project.links && project.links.length > 0}
      <ul class="mt-16 flex flex-wrap justify-center gap-10">
        {#each project.links as link (link.url)}
          <li>
            <a
              href={link.url}
              class="flex h-20 w-30 items-center justify-center overflow-hidden rounded-xl text-white md:h-28 md:w-56"
            >
              <img
                src={link.iconPath}
                alt="{project.title}'s custom website"
                class="object-contain md:h-28 md:w-56"
              />
            </a>
          </li>
        {/each}
      </ul>
    {/if}

    <div class="mt-15 flex flex-col items-center justify-center gap-4 md:mt-20 md:flex-row">
      <img
        class="w-max-xl w-5/6 md:w-1/3"
        src={project.thumbnail}
        alt="{project.title}'s thumbnail"
      />
      <p
        class="w-5/6 max-w-xl text-xl text-center text-gray-100 md:text-right md:w-1/3 md:text-2xl"
      >
        {project.description}
      </p>
    </div>

    <div class="mt-24 flex flex-col justify-evenly md:flex-row">
      {#if project.technologies && project.technologies.length > 0}
        <div class="flex flex-col items-center md:w-1/2">
          <p
            class="mb-6 font-source-code text-2xl font-bold text-white md:text-3xl lg:text-4xl xl:text-5xl"
          >
            &lt; Tecnologias /&gt;
          </p>
          <div class="mb-12 mt-6 flex flex-wrap justify-center gap-4 md:gap-8">
            {#each project.technologies as technology (technology.url)}
              <a
                href={technology.url}
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-20 w-20 content-center items-center gap-4 rounded-full bg-white/20 px-4 py-4 md:w-64 md:px-8"
              >
                <img src={technology.image} alt="Logótipo de {technology.name}" class="max-h-12" />
                {#if windowWidth > screenSizeThreshold}
                  <p translate="no" class="notranslate text-xl text-white">{technology.name}</p>
                {/if}
              </a>
            {/each}
          </div>
        </div>
      {/if}
      <div
        class="flex flex-col items-center {project.technologies && project.technologies.length > 0
          ? 'md:w-1/2'
          : 'md:w-full md:justify-center'}"
      >
        <p
          class="mb-6 font-source-code text-2xl font-bold text-white md:text-3xl lg:text-4xl xl:text-5xl"
        >
          &lt; Público Alvo /&gt;
        </p>
        <div class="flex justify-center gap-8">
          <p class="text-center text-xl font-semibold text-white md:text-3xl">
            {project.targetAudience}
          </p>
        </div>
      </div>
    </div>
  </section>
{:else}
  <p>A carregar os detalhes do projeto...</p>
{/if}
