<script lang="ts">
  let text = $state('');
  let words = $derived(text.trim() ? text.trim().split(/\s+/).length : 0);
  let chars = $derived(text.length);
</script>

<label for="wc" class="meta">Paste or type text:</label>
<textarea id="wc" bind:value={text}></textarea>
<div class="stats"><div><b>{words}</b>words</div><div><b>{chars}</b>characters</div></div>
