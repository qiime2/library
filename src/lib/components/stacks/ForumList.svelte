<script lang="ts">
    // One list of QIIME 2 Forum topics with a tag (stacks.json's forums), with
    // a link to all of the tag's topics.
    let { forum }: { forum: any } = $props();
    const number = (n: number) => n.toLocaleString('en-US');
</script>

<section>
    <h2 class="section-title with-aside">
        <span>{forum.title}</span>
        <a class="tag-chip" href={forum.url}>#{forum.tag}</a>
    </h2>
    <ol class="forum">
        {#each forum.topics as t}
        <li>
            <a href={t.url}>{t.title}</a>
            <p class="meta">
                {t.year} · {number(t.views)} views · {number(t.likes)} likes
                {#each t.tags as tag}<span class="tag">{tag}</span>{/each}
            </p>
        </li>
        {/each}
    </ol>
    <p class="section-more"><a href={forum.url}>All topics tagged {forum.tag} →</a></p>
</section>

<style>
    .tag-chip {
        font-family: var(--mono);
        font-size: 0.75rem;
        font-weight: 400;
        white-space: nowrap;
        background: #eef3f4;
        border: 1px solid var(--rule);
        border-radius: 999px;
        padding: 0.05rem 0.55rem;
        color: var(--teal);
    }
    .tag-chip:hover { background: #e2eaec; }
    .forum {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 0.4rem 1.5rem;
    }
    .forum li {
        padding: 0.55rem 0 0.6rem;
        border-bottom: 1px solid #eef0f0;
    }
    .forum li > a {
        font-weight: 600;
        color: var(--ink);
        line-height: 1.3;
    }
    .forum li > a:hover { text-decoration: underline; color: var(--teal); }
    .meta {
        margin-top: 0.2rem;
        font-size: 0.75rem;
        color: var(--muted);
    }
    .tag {
        margin-left: 0.35rem;
        font-family: var(--mono);
        font-size: 0.68rem;
        background: #f2f4f4;
        border-radius: 3px;
        padding: 0 0.3rem;
    }
</style>
