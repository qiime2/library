<script lang='ts'>
    import DistroCard from '$lib/components/cards/DistroCard.svelte';
    import Spotlight from '$lib/components/Spotlight.svelte';
    import { logos } from '$lib/scripts/distros';

    let {data} = $props();
</script>
<div class="max-width">
    <article class='pb-10'>
        <header class="prose prose-sm md:prose-base lg:prose-lg mt-10 max-w-4xl">
            <h1>Installation</h1>
            <p>
                Deploy <a href="https://qiime2.org">QIIME 2</a>, <a href="https://moshpit.qiime2.org">MOSHPIT</a>, and other <a href="https://rachis.org"><code>rachis</code></a>-based tools with conda or Docker.
                Installation instructions for each <a href="https://news.rachis.org/en/latest/glossary/#term-distribution">distribution</a>, as well as the list of <a href="https://news.rachis.org/en/latest/glossary/#term-plugin">plugins</a> built into each distribution and links to relevant documentation, are provided on each distribution's page.
            </p>
        </header>
        <div class="flex flex-col lg:flex-row lg:items-start gap-6">
            <div class="not-prose flex flex-wrap justify-center md:justify-start gap-6">
                {#each data.distros as distro}
                <DistroCard href='/install/{distro.name}' {...distro} logo={logos[distro.name]} />
                {/each}
            </div>
            {#if data.spotlight}
            <div class="w-full lg:w-[300px] shrink-0 lg:mt-6">
                <Spotlight spotlight={data.spotlight} />
            </div>
            {/if}
        </div>
    </article>
</div>
