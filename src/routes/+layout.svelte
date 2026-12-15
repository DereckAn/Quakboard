<script>
  import "../app.css";
  import { settingsStore } from "$lib/stores/settings.svelte";

  let { children } = $props();

  $effect(() => {
    document.documentElement.classList.toggle(
      "show-scrollbars",
      settingsStore.showScrollbars,
    );
  });
</script>

{@render children()}
