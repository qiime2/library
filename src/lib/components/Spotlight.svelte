<script lang="ts">
    // The Spotlight: a "tool of the moment" from library-catalog's
    // books/index.yml (`spotlight`), each entry shown from its `start` to its
    // `end` date, or the fallback photo when none is current.
    // Used on the home page, the Stacks page (/stacks) and the install pages
    // (/install and each distribution's page, through their layout).
    import { fmt } from '$lib/scripts/fmt';

    let { spotlight }: { spotlight: any } = $props();

    const today = new Date().toISOString().slice(0, 10);
    const day = (d: any) => String(d ?? '').slice(0, 10);
    const entry = $derived((spotlight?.current || []).find((e: any) =>
        (!e.start || day(e.start) <= today) && (!e.end || today <= day(e.end))));
</script>

{#if entry || spotlight?.fallback}
<section class="spotlight">
    {#if entry}
        <p class="spotlight-label">Spotlight</p>
        <a href={entry.url} class="spotlight-entry">
            {#if entry.image}<img src={entry.image} alt={entry.alt || ''} />{/if}
            <span class="spotlight-title">{@html fmt(entry.title)}</span>
            {#if entry.blurb}<span class="spotlight-blurb">{@html fmt(entry.blurb)}</span>{/if}
        </a>
    {:else}
        <img src={spotlight.fallback.image} alt={spotlight.fallback.alt}
            width="300" height="563" loading="lazy" />
    {/if}
</section>
{/if}

<style>
    .spotlight {
        background: #e8eef0;
        border: 1px solid var(--rule, #d9dee0);
        border-radius: 6px;
        padding: 0.9rem;
        max-width: 340px;
        margin-left: auto;
        margin-right: auto;
    }
    .spotlight img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 4px;
    }
    .spotlight-label {
        font-size: 0.68rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--muted, #5b6b70);
        margin-bottom: 0.4rem;
    }
    .spotlight-entry { display: block; }
    .spotlight-title {
        display: block;
        margin-top: 0.5rem;
        font-weight: 700;
        color: var(--ink, #2a414c);
    }
    .spotlight-entry:hover .spotlight-title { text-decoration: underline; }
    .spotlight-blurb {
        display: block;
        margin-top: 0.2rem;
        font-size: 0.85rem;
        line-height: 1.4;
        color: #44545a;
    }
</style>
