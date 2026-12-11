<script>
    import BaseCard from "./BaseCard.svelte";

    let { title, description, href, logo = '' } = $props();
</script>

<BaseCard href={href} classes='!bg-gray-50 !border-gray-200 !p-0'>
    {#if logo}<img src={logo} alt='' class='mx-auto mt-5 h-16 w-16 object-contain' />{/if}
    <h1 class='text-center text-xl font-bold text-[#2a414c] {logo ? "pt-2" : "pt-4"} pb-2'>{title}</h1>
    <p class='prose prose-sm mt-2 text-gray-600 min-h-32 bg-white border-t border-t-gray-200 p-6 rounded-b-lg h-full'>{description}</p>
</BaseCard>