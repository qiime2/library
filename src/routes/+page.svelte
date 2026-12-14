<script lang='ts'>
    // The home page: the introduction, cards for installing distributions and
    // the most recently updated stand-alone plugins, then parts of the Stacks
    // page (/stacks): the books, the featured forum topics and the random
    // cards, beside the news and the Spotlight.
    import '$lib/styles/stacks.css';
    import { fmt } from '$lib/scripts/fmt';
    import { logos, summaries } from '$lib/scripts/distros';
    import Spotlight from '$lib/components/Spotlight.svelte';
    import Shelf from '$lib/components/stacks/Shelf.svelte';
    import ForumList from '$lib/components/stacks/ForumList.svelte';
    import NewsList from '$lib/components/stacks/NewsList.svelte';
    import GlossaryCard from '$lib/components/stacks/GlossaryCard.svelte';
    import ShelvesCard from '$lib/components/stacks/ShelvesCard.svelte';
    import StandaloneCard from '$lib/components/stacks/StandaloneCard.svelte';
    import ActionCard from '$lib/components/stacks/ActionCard.svelte';

    import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    const s: any = data.stacks;
    const distros: any[] = data.distros || [];
    // An Introduction to Applied Bioinformatics stays on the Stacks page, to
    // leave room beside the rail.
    const books: any[] = (s.books || []).filter((b: any) => !b.url.includes('readiab.org'));
    const forum = (s.forums || []).find((f: any) => f.tag === 'featured-doc' && f.topics?.length);
    const glossary: any[] = s.glossary || [];
    const pages: any[] = s.pages || [];
    const standalone: any[] = s.standalone || [];
    const actions: any[] = s.actions || [];
    const news: any[] = s.news || [];
    const recent = [...standalone]
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
        .slice(0, 4);

    const date = (d: string) => new Date(d).toLocaleDateString('en-US',
        { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
</script>

<div class='max-width stacks'>
    <div class="prose lg:prose-lg max-w-4xl mt-10 mb-8">
        <h1 class='text-[#1a414c]'>Welcome to <code>rachis-library</code></h1>
        <p>
            <code>rachis-library</code> (formerly known as the QIIME 2 Library) is the distribution hub for software, learning and reference materials, and data resources for <a href="https://qiime2.org">QIIME 2</a>, <a href="https://moshpit.qiime2.org">MOSHPIT</a>, and other <a href="https://rachis.org"><code>rachis</code></a>-related tools.
            Learn to <a href="https://develop.rachis.org/en/stable/plugins/tutorials/intro.html">build your own plugins</a> and <a href="https://develop.rachis.org/en/stable/plugins/how-to-guides/distribute-on-library.html">distribute them on this site</a> in <i>Developing with <code>rachis</code></i>.<br/>
            (What's <code>rachis</code>? Read about that <a href="https://news.rachis.org/en/latest/2025-10-23-q2f-transition/">here</a>.)
        </p>
    </div>

    <!-- ============================ install cards ============================ -->
    <div class="install">
        <div class="install-card">
            <h2>Install distributions and learn which plugins they contain</h2>
            <ul>
                {#each distros as d}
                <li>
                    <a class="distro" href="/install/{d.name}">
                        {#if logos[d.name]}<img src={logos[d.name]} alt="" />{:else}<span></span>{/if}
                        <div>
                            <span class="name">{d.title}</span>
                            <span class="blurb">{@html fmt(summaries[d.name] || d.description)}</span>
                        </div>
                    </a>
                </li>
                {/each}
            </ul>
            <a class="foot" href="/install">All distributions →</a>
        </div>

        <div class="install-card">
            <h2>Install additional plugins to expand distribution functionality and access the latest methods</h2>
            <ul>
                {#each recent as p}
                <li>
                    <a href={p.url}>
                        <span class="name code">{p.name}</span>
                        <span class="owner">{p.owner}{p.date ? ` · updated ${date(p.date)}` : ''}</span>
                        <span class="blurb">{p.description}</span>
                    </a>
                </li>
                {/each}
            </ul>
            <a class="foot" href="/plugins">All plugins →</a>
        </div>
    </div>

    <!-- ========================== main column + rail ========================== -->
    <!-- the random cards come after the rail, so that under 1024 px, where
         everything is one column, the news and the Spotlight come before
         them; from 1024 px they sit under the main column (see the styles) -->
    <div class="columns home-columns" style="--rail-width: 25%">
    <main>
        {#if books.length}<Shelf {books} />{/if}

        {#if forum}<ForumList {forum} />{/if}
    </main>

    <aside class="rail">
        {#if news.length}<section class="rail-news"><NewsList {news} /></section>{/if}
        {#if s.spotlight}<section class="rail-spotlight"><Spotlight spotlight={s.spotlight} /></section>{/if}
    </aside>

    {#if glossary.length || pages.length || standalone.length || actions.length}
    <section class="picks two-up">
        {#if glossary.length}<GlossaryCard {glossary} />{/if}
        {#if pages.length}<ShelvesCard {pages} />{/if}
        {#if standalone.length}<StandaloneCard {standalone} />{/if}
        {#if actions.length}<ActionCard {actions} />{/if}
    </section>
    {/if}
    </div>
</div>

<style>
    .stacks { padding-bottom: 3rem; }

    /* ---------- install cards: side by side from 768 px ---------- */
    .install {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1.5rem;
        margin-bottom: 3rem;
    }
    @media (min-width: 768px) {
        .install { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    .install-card {
        display: flex;
        flex-direction: column;
        background: var(--paper);
        border: 1px solid var(--rule);
        border-top: 4px solid var(--teal);
        border-radius: 4px;
        padding: 1rem 1.25rem 0.9rem;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
    }
    .install-card h2 {
        font-size: 1.3rem;
        font-weight: 700;
        color: var(--teal);
        margin-bottom: 0.5rem;
    }
    .install-card li {
        padding: 0.55rem 0;
        border-bottom: 1px solid #eef0f0;
    }
    .install-card li:last-child { border-bottom: 0; }
    .distro {
        display: grid;
        grid-template-columns: 2.5rem minmax(0, 1fr);
        gap: 0.9rem;
        align-items: center;
    }
    .distro img {
        width: 2.5rem;
        height: 2.5rem;
        object-fit: contain;
    }
    .name {
        display: block;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.3;
    }
    .name.code { font-family: var(--mono); }
    li > a { display: block; }
    li > a:hover .name { text-decoration: underline; color: var(--teal); }
    .owner {
        display: block;
        font-size: 0.75rem;
        color: var(--muted);
    }
    .blurb {
        display: -webkit-box;
        -webkit-line-clamp: 1;
        line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-top: 0.1rem;
        font-size: 0.85rem;
        line-height: 1.4;
        color: #44545a;
    }
    .distro .blurb { -webkit-line-clamp: 2; line-clamp: 2; }
    .foot {
        margin-top: auto;
        padding-top: 0.5rem;
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--teal);
    }
    a.foot:hover { text-decoration: underline; }

    /* ---------- the random cards: two per row from 768 px ---------- */
    @media (min-width: 768px) {
        .picks.two-up { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    /* ---------- from 1024 px: the random cards under the main column, the
       rail beside both (any extra height of the rail goes below the cards) */
    @media (min-width: 1024px) {
        .home-columns { grid-template-rows: auto 1fr; }
        .home-columns > main { grid-column: 1; grid-row: 1; }
        .home-columns > .rail { grid-column: 2; grid-row: 1 / 3; }
        .home-columns > .picks { grid-column: 1; grid-row: 2; align-self: start; }
    }
</style>
