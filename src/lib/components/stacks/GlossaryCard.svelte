<script lang="ts">
    // "From the glossary": a random term from the news.rachis.org glossary,
    // with a button for another. Styled by $lib/styles/stacks.css.
    import { onMount } from 'svelte';
    import { pick } from '$lib/scripts/pick';

    let { glossary }: { glossary: any[] } = $props();
    let term: any = $state(null);
    onMount(() => { term = pick(glossary, null); });
</script>

<aside class="pick-card" style="--accent: #1a414c">
    <div class="card-label">
        <span>From the glossary</span>
        <button type="button" onclick={() => (term = pick(glossary, term))}>↻ another</button>
    </div>
    {#if term}
        <a class="pick-title" href={term.url}>{@html term.term}</a>
        <p class="pick-text">{@html term.definition}</p>
        <div class="card-foot">
            <a href={term.url}>Read the entry →</a>
            <a class="quiet" href={glossary[0].url.split('#')[0]}>All {glossary.length} terms</a>
        </div>
    {/if}
</aside>
