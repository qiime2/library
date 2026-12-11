<script lang="ts">
    // The newest posts on rachis.org/news (stacks.json's news).
    let { news }: { news: any[] } = $props();
    const date = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US',
        { year: 'numeric', month: 'short', day: 'numeric' });
</script>

<h2 class="section-title">News</h2>
<ol class="news">
    {#each news as post}
    <li>
        <time datetime={post.date}>{date(post.date)}</time>
        <a class="news-title" href={post.url}>{post.title}</a>
    </li>
    {/each}
</ol>
<p class="section-more"><a href="https://rachis.org/news/">All news →</a></p>

<style>
    .news li {
        padding: 0.6rem 0;
        border-bottom: 1px solid #eef0f0;
    }
    .news time {
        display: block;
        font-size: 0.72rem;
        color: var(--muted);
        font-family: var(--mono);
    }
    .news-title {
        font-weight: 600;
        line-height: 1.3;
        color: var(--ink);
    }
    .news-title:hover { text-decoration: underline; color: var(--teal); }
</style>
