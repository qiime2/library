<script lang="ts">
    import RepoCard from "$lib/components/cards/RepoCard.svelte";
    import SortButtons from "$lib/components/SortButtons.svelte";
    import SearchBar from "$lib/components/SearchBar.svelte";
    import { getFilterContext } from "$lib/contexts";
    import FilterCheckbox from "$lib/components/FilterCheckbox.svelte";
    import { fade } from "svelte/transition";


    let state = getFilterContext();
    const pluginSources = ["Stand-alone", "Distro-associated"] as const;
</script>

<div class="max-width">
    <header class="prose prose-sm md:prose-base lg:prose-lg mt-10 max-w-4xl">
        <h1>Library Plugins</h1>
        <p>
            <a href="https://news.rachis.org/en/latest/glossary/#term-plugin">Plugins</a> provide analysis functionality in the form of <a href="https://news.rachis.org/en/latest/glossary/#term-action">actions</a>, and anyone can develop and distribute them.
            By default, this page lists <a href="https://news.rachis.org/en/latest/glossary/#term-library-plugin">library (i.e., stand-alone) plugins</a> - some are used to expand the functionality of a <a href="https://news.rachis.org/en/latest/glossary/#term-distribution">distribution</a>, while others are distributed for use as their own stand-alone tools.
            Clicking the link for a plugin will let you see what actions are available for it, where you can find its documentation, and how you can install it.
        </p>
    </header>
    <div class='sm:flex items-end border-[#1a414c] border-b-4 pb-4 mb-4 mt-10'>
        <SearchBar />
        <SortButtons />
    </div>
    <div class="sm:flex gap-4 md:gap-12 relative">
        <div class="prose shrink-0 lg:sticky top-[60px] self-start">
            <dl class='grid grid-cols-4 gap-4 sm:grid-cols-1 sm:auto-rows-min'>
                <div>
                    <dt class='border-b-2 border-b-gray-700 text-gray-700 mb-1 mt-0'>Epoch</dt>
                    {#each state.filtered_epochs as epoch (epoch)}
                    <dd class='mt-0 ml-0 pl-1' transition:fade><FilterCheckbox name={epoch} attr={state.filters.epochs}/></dd>
                    {/each}
                </div>
                <div>
                    <dt class='border-b-2 border-b-gray-700 text-gray-700 mb-1 mt-0'>Base Distribution</dt>
                    {#each state.filtered_distros as distro (distro)}
                    <dd class='mt-0 ml-0 pl-1' transition:fade><FilterCheckbox name={distro} attr={state.filters.distros}/></dd>
                    {/each}
                </div>
                <div>
                    <dt class='border-b-2 border-b-gray-700 text-gray-700 mb-1 mt-0'>Status</dt>
                    {#each ['passed', 'failed'] as status}
                    <dd class='mt-0 ml-0 pl-1'><FilterCheckbox name={status} attr={state.filters.status}/></dd>
                    {/each}
                </div>
                <div>
                    <dt class='border-b-2 border-b-gray-700 text-gray-700 mb-1 mt-0'>Plugin Source</dt>
                    {#each pluginSources as source}
                    <dd class='mt-0 ml-0 pl-1'><FilterCheckbox name={source} attr={state.filters.source}/></dd>
                    {/each}
                </div>
            </dl>
        </div>
        <div class="pt-7 mx-auto grid gap-6 auto-rows-fr max-h-min grid-cols-1 w-full max-w-4xl">
            {#each state.filtered as repo_overview (repo_overview.name)}
                <RepoCard {repo_overview} />
            {/each}
            <!-- These are load-bearing divs, they keep the auto-row in check -->
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
    </div>
</div>
