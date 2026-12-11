<script lang="ts">
  import ErrorPage from './_components/error/error-page.svelte';
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>Erro | NIFEUP</title>
</svelte:head>

<ErrorPage
  status={page.status}
  title="Erro"
  heading="O que correu mal?"
  text={page.error?.message ?? 'Erro desconhecido'}
  buttonText="Voltar"
  buttonWidth="medium"
/>
