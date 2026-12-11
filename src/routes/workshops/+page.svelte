<script lang='ts'>
  import type { PageProps } from './$types';

	let { data }: PageProps = $props();

    // A workshop is upcoming until its last date is over. A date can be a day
    // (2027-06-14), or a month (2027-06) or year (2027) while the dates are not
    // set; the workshop then stays upcoming until that month or year is over.
    // Entries without dates are past (the oldest ones have none).
    const today = new Date().toISOString().slice(0, 10);
    const last = (w: any) => w.end_date || w.start_date || '';
    const isUpcoming = (w: any) => last(w) !== '' && today.slice(0, last(w).length) <= last(w);
    const upcoming = data.workshops.filter(isUpcoming)
        .sort((a: any, b: any) => a.start_date.localeCompare(b.start_date));
    const past = data.workshops.filter((w: any) => !isUpcoming(w));
</script>

{#snippet title(workshop: any)}
    {#if workshop.url !== ""}
    <a href={workshop.url} target="_blank" rel="noopener noreferrer">{workshop.title}</a>
    {:else}
    {workshop.title}
    {/if}
{/snippet}

<!-- "Jan. 27, 2026 - Jan. 29, 2026" on two lines; "Summer 2027, dates TBD" as it is -->
{#snippet when(workshop: any)}
    {@const [start, end] = workshop.dates.split(' - ')}
    {#if end}
    <td class='w-max whitespace-nowrap align-middle'>{start}<br/> - {end}</td>
    {:else}
    <td class='align-middle'>{start}</td>
    {/if}
{/snippet}

<div class="max-width">
    <article class="prose prose-sm md:prose-base lg:prose-lg mt-10 mx-2 max-w-none">
        <!-- the photo beside the title and introduction from 768 px, below them on
             smaller screens -->
        <div class="intro">
        <div>
        <h1>Workshops</h1>
        <p>Our workshops are a chance to learn <a href="https://qiime2.org">QIIME 2</a>, <a href="https://moshpit.qiime2.org">MOSHPIT</a>, or other tools in the <a href="https://rachis.org"><code>rachis</code></a> ecosystem hands-on, from the people who developed them. If you're interested in attending a workshop, pay attention to this page and the <a href="https://forum.qiime2.org">QIIME 2 Forum</a> for announcements. If you're interested in hosting a workshop, send an email to <a href="mailto:cap-lab@nau.edu">cap-lab@nau.edu</a>. See photos and anonymous student feedback from our January 2026 workshop <a href="https://cv.caplab.dev/mowma">here</a>.</p>
        </div>
        <img class="not-prose intro-photo" src="/workshops/hands-on.jpg" width="640" height="640"
            alt="An instructor leans in to help a participant at a laptop, while another participant works at the same table." />
        </div>

        {#if upcoming.length}
        <h2>Upcoming workshops</h2>
        <table class='w-full'>
            <thead>
                <tr><th>Title</th><th>Location</th><th>Dates</th></tr>
            </thead>
            <tbody>
                {#each upcoming as workshop}
                <tr>
                    <td class='align-middle'>
                        {@render title(workshop)}
                        {#if workshop.description}<p class="description">{workshop.description}</p>{/if}
                    </td>
                    <td class='align-middle'>{workshop.location}</td>
                    {@render when(workshop)}
                </tr>
                {/each}
            </tbody>
        </table>
        {/if}

        <h2>Past workshops</h2>
        <table class='w-full'>
            <thead>
                <tr><th>Title</th><th>Location</th><th>Dates</th></tr>
            </thead>
            <tbody>
                {#each past as workshop}
                <tr>
                    <td class='align-middle'>{@render title(workshop)}</td>
                    <td class='align-middle'>{workshop.location}</td>
                    {@render when(workshop)}
                </tr>
                {/each}
            </tbody>

        </table>
    </article>
</div>

<style>
    .intro-photo {
        display: block;
        width: 100%;
        max-width: 340px;
        height: auto;
        margin: 0 auto 1.5rem;
        border-radius: 6px;
    }
    @media (min-width: 768px) {
        .intro {
            display: grid;
            grid-template-columns: minmax(0, 1fr) min(30%, 340px);
            gap: 2.5rem;
            align-items: center;
        }
        .intro-photo { margin: 0; }
    }
    .description {
        margin: 0.25em 0 0;
        font-size: 0.9em;
        color: #5b6b70;
    }
</style>
