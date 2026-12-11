<script lang="ts">
    // The Stacks: the hub for the rachis, QIIME 2 and MOSHPIT documentation.
    // Content comes from library-catalog's books/index.yml through
    // npm-scripts/2-update-stacks.ts (static/json/stacks.json), and the plugin
    // and tutorial docs from 2-update-books.ts (static/json/books.json).
    // The cards, lists and shared styles are shared with the home page.
    import '$lib/styles/stacks.css';
    import { fmt } from '$lib/scripts/fmt';
    import Spotlight from '$lib/components/Spotlight.svelte';
    import Shelf from '$lib/components/stacks/Shelf.svelte';
    import ForumList from '$lib/components/stacks/ForumList.svelte';
    import NewsList from '$lib/components/stacks/NewsList.svelte';
    import GlossaryCard from '$lib/components/stacks/GlossaryCard.svelte';
    import ShelvesCard from '$lib/components/stacks/ShelvesCard.svelte';
    import StandaloneCard from '$lib/components/stacks/StandaloneCard.svelte';
    import ActionCard from '$lib/components/stacks/ActionCard.svelte';

    let { data } = $props();
    const s = data.stacks;
    const books: any[] = s.books || [];
    const featured: any[] = s.featured || [];
    const glossary: any[] = s.glossary || [];
    const pages: any[] = s.pages || [];
    const news: any[] = s.news || [];
    const forums: any[] = (s.forums || []).filter((f: any) => f.topics?.length);
    const standalone: any[] = s.standalone || [];
    const actions: any[] = s.actions || [];

    const plugins: any[] = data.plugins || [];
    const tutorials: any[] = data.tutorials || [];
</script>

<svelte:head>
    <title>The rachis-library stacks</title>
</svelte:head>

<div class="max-width stacks">

<!-- ================================ header ================================ -->
<header class="masthead">
    <div class="title-block">
        <h1>The <code>rachis-library</code> stacks</h1>
        <p class="welcome">Supporting accessibility and understanding of our tools is a core goal of the <a href="https://rachis.org"><code>rachis</code></a> ecosystem, and we put a lot of effort into our documentation to advance that goal. This page is the central hub for that documentation, including our online books, our tutorials and other articles, and reference information. If there's something you think we can be doing to improve our documentation, <a href="https://forum.qiime2.org/c/ideas-and-suggestions/9">we'd love to hear from you!</a></p>
    </div>

    <!-- The glossary and shelves cards: here on medium and large screens,
         under the Spotlight on small ones (one copy shows). -->
    {#if glossary.length}<div class="header-pick"><GlossaryCard {glossary} /></div>{/if}
    {#if pages.length}<div class="header-pick"><ShelvesCard {pages} /></div>{/if}
</header>

<!-- ================================ books ================================= -->
{#if books.length}<div class="shelf-section"><Shelf {books} /></div>{/if}

<!-- ========================== main column + rail ========================== -->
<div class="columns">
<main>
    {#if featured.length}
    <section>
        <h2 class="section-title">Featured reading</h2>
        <div class="articles">
            {#each featured as a, i}
            <svelte:element this={a.url ? 'a' : 'div'} href={a.url}
                class="article" class:lead={i === 0} class:unavailable={!a.url}
                style={`--spine: ${a.color}`}>
                <div class="article-art">
                    {#if a.image}
                        <img src={a.image} alt="" loading="lazy" />
                    {:else if a.code}
                        <pre class="code-art" class:alignment={a.code_style === 'alignment'}>{a.code.trimEnd()}</pre>
                    {/if}
                    {#if a.status}<span class="status">{a.status}</span>{/if}
                </div>
                <div class="article-text">
                    <p class="from"><span class="dot"></span>{@html fmt(a.book)} · {a.kind}</p>
                    <h3>{@html fmt(a.title)}</h3>
                    <p class="excerpt">{@html fmt(a.blurb)}</p>
                    {#if a.facts}<p class="facts">{a.facts}</p>{/if}
                </div>
            </svelte:element>
            {/each}
        </div>
    </section>
    {/if}

    {#each forums as forum}<ForumList {forum} />{/each}

    {#if plugins.length || tutorials.length}
    <section>
        <h2 class="section-title">More on the shelves</h2>
        <div class="more-shelves">
            {#if plugins.length}
            <div>
                <h3>Plugin documentation</h3>
                <ul>{#each plugins as p}<li><a href={p.url}>{p.title}</a></li>{/each}</ul>
            </div>
            {/if}
            {#if tutorials.length}
            <div>
                <h3>Dataset tutorials</h3>
                <ul>{#each tutorials as t}<li><a href={t.url}>{t.title}</a></li>{/each}</ul>
            </div>
            {/if}
        </div>
    </section>
    {/if}
</main>

<aside class="rail">
    {#if news.length}<section class="rail-news"><NewsList {news} /></section>{/if}

    <!-- a section here, so the rail's spacing between sections applies -->
    <section class="rail-spotlight"><Spotlight spotlight={s.spotlight} /></section>

    {#if standalone.length || actions.length || glossary.length || pages.length}
    <section class="picks">
        {#if glossary.length}<div class="rail-pick"><GlossaryCard {glossary} /></div>{/if}
        {#if pages.length}<div class="rail-pick"><ShelvesCard {pages} /></div>{/if}
        {#if standalone.length}<StandaloneCard {standalone} />{/if}
        {#if actions.length}<ActionCard {actions} />{/if}
    </section>
    {/if}
</aside>
</div>

</div>

<style>
    /* The colors, section titles, random cards and columns are in
       $lib/styles/stacks.css, and the shelf, forum and news lists' styles
       in their components. */

    /* ---------- header ---------- */
    .masthead {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1.25rem;
        margin: 2.5rem 0 2.25rem;
        align-items: end;
    }
    @media (min-width: 768px) {
        .masthead { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .title-block { grid-column: 1 / -1; }
    }
    @media (min-width: 1280px) {
        .masthead { grid-template-columns: minmax(0, 1fr) 330px 330px; }
        .title-block { grid-column: auto; }
    }
    h1 {
        font-size: clamp(2rem, 4vw, 3rem);
        font-weight: 800;
        color: var(--teal);
        line-height: 1.1;
        letter-spacing: -0.01em;
    }
    h1 code {
        font-weight: 600;
        font-size: 0.9em;
    }
    .welcome {
        margin-top: 0.75rem;
    }
    /* the teal is too close to the text's color to mark a link on its own */
    .welcome a {
        color: var(--teal);
        font-weight: 600;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 3px;
    }
    .welcome a:hover { text-decoration-thickness: 2px; }

    .shelf-section { margin-bottom: 3rem; }

    /* ---------- featured reading ---------- */
    .articles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
        gap: 1.25rem;
    }
    /* three columns beside the rail: the lead card plus seven fill three rows */
    @media (min-width: 1024px) {
        .articles { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    .article {
        display: flex;
        flex-direction: column;
        background: white;
        border: 1px solid var(--rule);
        border-top: 4px solid var(--spine);
        border-radius: 4px;
        overflow: hidden;
        transition: box-shadow 0.15s ease;
    }
    a.article:hover { box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15); }
    a.article:hover h3 { text-decoration: underline; }
    .article-art {
        position: relative;
        aspect-ratio: 16 / 9;
        display: flex;
        align-items: center;
        justify-content: center;
        background: white;
        border-bottom: 1px solid #eef0f0;
        overflow: hidden;
    }
    .article-art img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        padding: 0.5rem;
    }
    .article-text { padding: 0.75rem 0.9rem 0.9rem; }
    .from {
        font-size: 0.72rem;
        color: var(--muted);
        display: flex;
        align-items: center;
        gap: 0.35rem;
    }
    .article h3 {
        margin-top: 0.3rem;
        font-weight: 700;
        font-size: 1.05rem;
        line-height: 1.25;
        color: var(--ink);
    }
    .excerpt {
        margin-top: 0.35rem;
        font-size: 0.85rem;
        line-height: 1.4;
        color: #44545a;
        display: -webkit-box;
        -webkit-line-clamp: 4;
        line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .facts {
        margin-top: 0.5rem;
        font-size: 0.72rem;
        font-weight: 700;
        color: var(--spine);
    }
    @media (min-width: 768px) {
        .article.lead {
            grid-column: span 2;
            flex-direction: row;
        }
        .article.lead .article-art {
            flex: 0 0 58%;
            aspect-ratio: auto;
            border-bottom: 0;
            border-right: 1px solid #eef0f0;
        }
        .article.lead .article-text {
            align-self: center;
            padding: 1rem 1.2rem;
        }
        .article.lead h3 { font-size: 1.45rem; }
        .article.lead .excerpt { -webkit-line-clamp: 6; line-clamp: 6; font-size: 0.95rem; }
    }
    /* small screens: one card per row, compact, the image beside the text
       (the lead card stays tall) */
    @media (max-width: 767px) {
        .articles { grid-template-columns: minmax(0, 1fr); }
        .article:not(.lead) { flex-direction: row; }
        .article:not(.lead) .article-art {
            flex: 0 0 36%;
            aspect-ratio: auto;
            border-bottom: 0;
            border-right: 1px solid #eef0f0;
        }
        .article:not(.lead) .code-art { font-size: 0.45rem; }
        .article:not(.lead) .code-art.alignment { font-size: 0.5rem; letter-spacing: 0; }
        .article:not(.lead) .excerpt { -webkit-line-clamp: 3; line-clamp: 3; }
    }
    .unavailable { cursor: default; }
    .unavailable .article-art img { filter: grayscale(1); opacity: 0.45; }
    .status {
        position: absolute;
        top: 0.6rem;
        right: 0.6rem;
        background: var(--teal);
        color: white;
        font-size: 0.7rem;
        font-weight: 700;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
    }

    .code-art {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0.6rem 0.7rem;
        background: var(--teal);
        color: #d9efe9;
        font-family: var(--mono);
        font-size: 0.62rem;
        line-height: 1.45;
        overflow: hidden;
        white-space: pre;
    }
    .code-art.alignment {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
        letter-spacing: 0.06em;
        background: #2b2b2b;
        color: #f4e3c3;
    }

    /* ---------- more ---------- */
    .more-shelves {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1rem 2rem;
        font-size: 0.9rem;
    }
    .more-shelves h3 {
        font-weight: 700;
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        margin-bottom: 0.3rem;
    }
    .more-shelves li { padding: 0.15rem 0; }
    .more-shelves a { color: var(--teal); }
    .more-shelves a:hover { text-decoration: underline; }

    /* ---------- small screens (below 768 px) ---------- */
    /* the glossary and shelves cards move from the header to the top of the
       random cards under the Spotlight */
    .rail-pick { display: none; }
    @media (max-width: 767px) {
        .header-pick { display: none; }
        .rail-pick { display: block; }
    }
</style>
