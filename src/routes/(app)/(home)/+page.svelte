<script lang="ts">
  import DepartmentsSection from './_components/departments-section.svelte';
  import AboutSection from './_components/about-section.svelte';
  import HeroSection from './_components/hero-section.svelte';
  import StatsSection from './_components/stats-section.svelte';
</script>

<svelte:head>
  <title>NIFEUP – Núcleo de Estudantes de Informática da FEUP</title>
  <meta
    name="description"
    content="Núcleo de Estudantes de Engenharia Informática da Faculdade de Engenharia da Universidade do Porto. Um grupo de estudantes a desenvolver para estudantes."
  />
  <meta property="og:title" content="NIFEUP – Núcleo de Estudantes de Informática da FEUP" />
  <meta
    property="og:description"
    content="Núcleo de Estudantes de Engenharia Informática da Faculdade de Engenharia da Universidade do Porto. Um grupo de estudantes a desenvolver para estudantes."
  />
  <meta property="og:image" content="https://nifeup.com/images/og_preview.png" />
  <meta name="twitter:title" content="NIFEUP – Núcleo de Estudantes de Informática da FEUP" />
  <meta
    name="twitter:description"
    content="Núcleo de Estudantes de Engenharia Informática da Faculdade de Engenharia da Universidade do Porto. Um grupo de estudantes a desenvolver para estudantes."
  />
  <meta name="twitter:image" content="https://nifeup.com/images/og_preview.png" />
</svelte:head>

<div class="flex w-full flex-col">
  <HeroSection />
  <AboutSection />
  <DepartmentsSection />
  <StatsSection />
</div>
