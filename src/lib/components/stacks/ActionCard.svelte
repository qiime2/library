<script lang="ts">
    // "From the reference": a random action of a distribution, with its
    // description and a button for another. Styled by $lib/styles/stacks.css.
    import { onMount } from 'svelte';
    import { pick } from '$lib/scripts/pick';

    let { actions }: { actions: any[] } = $props();
    let action: any = $state(null);
    onMount(() => { action = pick(actions, null); });
    const number = (n: number) => n.toLocaleString('en-US');
</script>

<aside class="pick-card action-card" style={`--accent: ${action?.color || '#ed2224'}`}>
    <div class="card-label">
        <span>From the reference</span>
        <button type="button" onclick={() => (action = pick(actions, action))}>↻ another</button>
    </div>
    {#if action}
        <p class="pick-book"><span class="dot"></span>{action.in.join(' and ')} · {action.type}</p>
        <a class="pick-title code-title" href={action.url}>{action.name}</a>
        <p class="pick-text long">{action.description}</p>
        <div class="card-foot">
            <a href={action.url}>Read the reference →</a>
            <span class="quiet">{number(actions.length)} actions</span>
        </div>
    {/if}
</aside>

<style>
    /* room for the description (two classes, to outrank .stacks .pick-card) */
    .pick-card.action-card { height: 18rem; }
</style>
