<script lang="ts">
    import "../app.css";
    import NavBanner from "$lib/components/NavBanner.svelte";
    import Navigation from "$lib/components/Navigation.svelte";
    const entries: [string, string][] = [
      ['/quickstart', 'Quickstart'],
      ['/plugins', 'Plugins'],
      ['/stacks', 'Docs'],
      ['/videos', 'Videos'],
      ['/workshops', 'Workshops'],
      ['/data-resources', 'Resources'],
    ]
</script>


<svelte:head>
  <title>rachis-library</title>
</svelte:head>

<NavBanner/>
<nav class='pl-2 scroll-edge z-50'>
  <div class='flex max-width'>
    <a href='/' class='mr-auto' id='navlogo'>
      <img src='/rachis-stamp.svg' alt='' />
      <code>rachis-library</code>
    </a>
    <Navigation {entries} isActive={(path, url) => path.startsWith(url)} includeHome={true}/>
</nav>
<slot />
<footer class='mt-10'></footer>

<style lang='postcss'>
  @reference 'tailwindcss/theme';
  nav {
    box-shadow: rgb(153, 153, 153) 0px 1px 5px;
    background-color: #f8f8f8;
    @apply sticky
    w-full
    z-10
    top-0
    left-0
    right-0;
  }

  #navlogo {
    height: 40px;
    color: #1a414c;
    text-decoration: none;
    @apply my-1 flex items-center gap-2 font-mono text-xl font-semibold;
  }

  #navlogo img {
    width: 40px;
    height: 40px;
  }

</style>