<script lang='ts'>
    // The install pages (/install and each distribution's page) share the
    // Spotlight: beside the page on large screens, in the same place on every
    // one of them so it stays put when moving between them, and under the page
    // on small screens.
    import Spotlight from '$lib/components/Spotlight.svelte';
    import type { LayoutProps } from './$types';

    let { data, children }: LayoutProps = $props();
</script>
<div class="max-width flex flex-col lg:flex-row lg:items-start gap-6">
    <div class="min-w-0 flex-1">
        {@render children()}
    </div>
    {#if data.spotlight}
    <aside class="w-full lg:w-[300px] shrink-0 lg:mt-10">
        <Spotlight spotlight={data.spotlight} />
    </aside>
    {/if}
</div>
