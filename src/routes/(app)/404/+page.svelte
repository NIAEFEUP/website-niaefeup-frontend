<script lang="ts">
  import ErrorPage from '../_components/error/error-page.svelte';
</script>

<svelte:head>
  <title>Página não encontrada | NIFEUP</title>
</svelte:head>

<ErrorPage
  status="404"
  title="Página não encontrada"
  heading="Perdeste-te?"
  text="A página que procuras não existe ou foi movida."
  buttonText="Voltar ao início"
  buttonWidth="large"
/>
