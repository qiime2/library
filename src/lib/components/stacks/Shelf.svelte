<script lang="ts">
    // The books on a shelf, each with its audience and description under it;
    // on small screens a list, each cover with its description beside it.
    import { fmt } from '$lib/scripts/fmt';

    let { books }: { books: any[] } = $props();
</script>

<section>
    <h2 class="section-title">The books</h2>
    <div class="shelf-scroll"><div class="shelf-inner" style={`--n: ${books.length}`}>
        <div class="shelf">
            {#each books as book, i}
            <a class="cover" href={book.url} style={`--spine: ${book.color}; --row: ${i + 1}`}>
                <div class="spine"></div>
                <div class="cover-body">
                    <div class="art">{#if book.image}<img src={book.image} alt="" />{/if}</div>
                    <div class="cover-label">
                        <h3>{@html fmt(book.title)}</h3>
                        <p class="host">{new URL(book.url).host}</p>
                    </div>
                </div>
            </a>
            {/each}
        </div>
        <div class="shelf-board"></div>
        <div class="shelf-tags">
            {#each books as book, i}
            <div class="shelf-tag" style={`--row: ${i + 1}`}>
                <span class="audience" style={`--spine: ${book.color}`}>{book.audience}</span>
                <p>{@html fmt(book.description)}</p>
            </div>
            {/each}
        </div>
    </div></div>
</section>

<style>
    /* covers, board and labels scroll together on narrow screens */
    .shelf-scroll { overflow-x: auto; }
    .shelf-inner { min-width: calc(var(--n) * 190px); }
    .shelf,
    .shelf-tags {
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        gap: 1.25rem;
        padding: 0 0.75rem;
    }
    .shelf { align-items: end; padding-top: 0.5rem; }
    .cover {
        display: flex;
        aspect-ratio: 3 / 4.1;
        background: white;
        border: 1px solid var(--rule);
        border-left: 0;
        border-radius: 2px 5px 5px 2px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
        transition: transform 0.15s ease, box-shadow 0.15s ease;
        overflow: hidden;
    }
    .cover:hover {
        transform: translateY(-6px);
        box-shadow: 0 10px 18px rgba(0, 0, 0, 0.2);
    }
    .spine {
        flex: 0 0 12px;
        background: var(--spine);
        box-shadow: inset -2px 0 3px rgba(0, 0, 0, 0.25);
    }
    .cover-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
    }
    .art {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.1rem;
    }
    .art img {
        max-width: 82%;
        max-height: 100%;
        object-fit: contain;
    }
    .cover-label {
        border-top: 3px solid var(--spine);
        padding: 0.55rem 0.7rem 0.65rem;
        background: var(--paper);
    }
    .cover-label h3 {
        font-weight: 700;
        font-size: 0.95rem;
        line-height: 1.2;
        color: var(--ink);
    }
    .host {
        margin-top: 0.25rem;
        font-family: var(--mono);
        font-size: 0.7rem;
        color: var(--muted);
    }
    .shelf-board {
        height: 14px;
        margin: 0 0 0.9rem;
        background: linear-gradient(#8a6a4a, #6e5238);
        border-radius: 2px;
        box-shadow: 0 6px 8px -4px rgba(0, 0, 0, 0.35);
    }
    .shelf-tag {
        font-size: 0.8rem;
        line-height: 1.35;
        color: var(--muted);
    }
    .audience {
        display: inline-block;
        font-size: 0.68rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--spine);
        margin-bottom: 0.2rem;
    }

    /* small screens (below 768 px): the books as a list, each cover with its
       description beside it */
    @media (max-width: 767px) {
        .shelf-scroll { overflow-x: visible; }
        .shelf-inner {
            min-width: 0;
            display: grid;
            grid-template-columns: 130px minmax(0, 1fr);
            gap: 1.25rem 1rem;
            align-items: center;
        }
        .shelf, .shelf-tags { display: contents; }
        .cover { grid-column: 1; grid-row: var(--row); }
        .shelf-tag { grid-column: 2; grid-row: var(--row); font-size: 0.85rem; }
        .shelf-board { display: none; }
        .art { padding: 0.6rem; }
        .cover-label { padding: 0.4rem 0.5rem 0.5rem; }
        .cover-label h3 { font-size: 0.8rem; }
        .host { font-size: 0.62rem; }
    }
</style>
