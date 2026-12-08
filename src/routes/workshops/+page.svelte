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
        <h1>Workshops</h1>
        <p class="placeholder">[About the workshops: to be written.]</p>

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
    .placeholder {
        color: #a0a8ab;
        font-style: italic;
    }
    .description {
        margin: 0.25em 0 0;
        font-size: 0.9em;
        color: #5b6b70;
    }
</style>
