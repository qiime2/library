<script lang="ts">
    // "Stand-alone plugin": a random plugin that the newest distributions
    // don't include, with a button for another. Styled by
    // $lib/styles/stacks.css.
    import { onMount } from 'svelte';
    import { pick } from '$lib/scripts/pick';

    let { standalone }: { standalone: any[] } = $props();
    let plugin: any = $state(null);
    onMount(() => { plugin = pick(standalone, null); });
</script>

<aside class="pick-card" style="--accent: #6e5238">
    <div class="card-label">
        <span>Stand-alone plugin</span>
        <button type="button" onclick={() => (plugin = pick(standalone, plugin))}>↻ another</button>
    </div>
    {#if plugin}
        <p class="pick-book">{plugin.owner}</p>
        <a class="pick-title code-title" href={plugin.url}>{plugin.name}</a>
        <p class="pick-text short">{plugin.description}</p>
        <div class="card-foot">
            <a href={plugin.url}>Plugin page →</a>
            <a class="quiet" href="/plugins">All plugins</a>
        </div>
    {/if}
</aside>
