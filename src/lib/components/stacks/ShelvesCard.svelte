<script lang="ts">
    // "From the shelves": a random page from a random book, with a button for
    // another. Styled by $lib/styles/stacks.css.
    import { onMount } from 'svelte';
    import { fmt } from '$lib/scripts/fmt';
    import { pagePicker } from '$lib/scripts/pick';

    let { pages }: { pages: any[] } = $props();
    const pickPage = pagePicker(pages);
    let page: any = $state(null);
    onMount(() => { page = pickPage(null); });
</script>

<aside class="pick-card" style={`--accent: ${page?.color || '#1a414c'}`}>
    <div class="card-label">
        <span>From the shelves</span>
        <button type="button" onclick={() => (page = pickPage(page))}>↻ another</button>
    </div>
    {#if page}
        <p class="pick-book"><span class="dot"></span>{@html fmt(page.book)}</p>
        <a class="pick-title page-title" href={page.url}>{@html fmt(page.title)}</a>
        {#if page.excerpt}<p class="pick-text short">{page.excerpt}</p>{/if}
        <div class="card-foot">
            <a href={page.url}>Read it →</a>
            <span class="quiet">{pages.length} pages</span>
        </div>
    {/if}
</aside>
