<script lang="ts">
  import Head from '$lib/Head.svelte';
  import Demo from '$lib/Demo.svelte';
  import FanOut from '$lib/demos/FanOut.svelte';
  import Rules from '$lib/demos/Rules.svelte';
  import Contact from '$lib/Contact.svelte';
  import { site, jobs, earlier, merged, small, tools } from '$lib/data/site';
  import { projects } from '$lib/data/projects';
  import { work, file } from '$lib/to';

  const find = (slug: string) => projects.find((p) => p.slug === slug)!;
  const movie = find('movie-reservation');
  const featured = [find('spacebook'), find('ai-fallback')];
  const others = [find('dance-agents'), find('url-shortener')];
  const person = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: 'Senior backend engineer',
    url: site.url,
    image: site.url + '/portrait.jpeg',
    email: 'mailto:' + site.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gitam University' },
    knowsAbout: ['Java', 'Spring Boot', 'PostgreSQL', 'Concurrency', 'Distributed systems'],
    sameAs: site.links.map((l) => l.href)
  });
</script>

<Head title="Saketh Balijepalli, senior backend engineer" description={site.description} />
<svelte:head>{@html `<script type="application/ld+json">${person}</script>`}</svelte:head>

<section class="hero house">
  <div class="wrap">
    <div class="intro">
      <h1><span>Backend work is hard to see.</span> <span>Here you can break it.</span></h1>
      <p>
        I’m Saketh, a <strong>senior backend engineer</strong> in Hyderabad. On a US lending platform I helped cut
        <strong>p99 latency by 50 to 60%</strong>. I work in Java and Spring Boot, and I’m open to remote and hybrid roles.
      </p>
      <div class="actions">
        <a class="button solid" href="#projects">See the projects</a>
        <a class="button" href={file(site.resume)}>Read my résumé</a>
      </div>
      <p class="aside">
        This seat plan follows my <a href={work(movie.slug)}>movie reservation backend</a>. Turn on a protection to
        stop the double booking.
      </p>
    </div>
    <Demo slug={movie.slug} />
  </div>
</section>

<section id="experience" class="wrap block">
  <h2>Experience</h2>
  <h3 class="adf-name">ADF Data Science, senior software engineer</h3>
  <p class="soft">May 2021 to July 2024</p>
  <div class="adf">
    <div class="copy">
      <h4>Ask every partner at once</h4>
      <p>
        ADF runs a consumer lending platform that works with partners such as Credit Karma, LendingTree and Even Financial.
        One service called partners in turn, so an applicant waited for all of them added together.
      </p>
      <p>With a teammate, I rewrote it to make the calls in parallel. <strong>p99 latency fell by 50 to 60%.</strong></p>
    </div>
    <FanOut />
  </div>
  <div class="adf">
    <div class="copy">
      <h4>Change a lending rule without a release</h4>
      <p>
        I led the rebuild of underwriting as a state machine driven by configuration, so changing a rule no longer needed a
        deployment.
      </p>
      <p>
        I also built the service that explains why an application was declined, which people used to look up by hand, and
        brought interns and junior engineers onto the team through code reviews and one-to-ones.
      </p>
    </div>
    <Rules />
  </div>

  <div class="about">
    <img src={file('/portrait.webp')} width="603" height="724" alt="Saketh in sunglasses beside a lake, with forested hills behind him" loading="lazy" />
    <ol class="jobs">
      {#each [...jobs, ...earlier] as j}
        <li>
          <h3>{j.where}</h3>
          <div>
            <p class="role">{j.role}<span class="soft">{j.when}</span></p>
            {#each j.text as t}<p>{t}</p>{/each}
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section id="projects" class="block">
  <div class="wrap"><h2>Projects</h2></div>
  <div class="wrap tickets">
    {#each featured as p}
      <article class="ticket" style="--stock:var(--{p.tone})">
        <div class="face">
          <h3>{p.name}</h3>
          <p class="summary">{p.summary}</p>
          <p class="stack">{p.stack}</p>
          <p class="links">
            <a href={work(p.slug)}>How it works<span class="sr">, {p.name}</span></a>
            <a href={p.repo}>Code on GitHub<span class="sr">, {p.name}</span></a>
          </p>
        </div>
        <div class="stub">
          <p class="try">{p.try}</p>
          <Demo slug={p.slug} />
        </div>
      </article>
    {/each}
    <div class="pair">
      {#each others as p}
        <article class="half" style="--stock:var(--{p.tone})">
          <h3>{p.name}</h3>
          <p class="summary">{p.summary}</p>
          <p class="stack">{p.stack}</p>
          <p class="links">
            <a href={work(p.slug)}>Try it and see how it works<span class="sr">, {p.name}</span></a>
            <a href={p.repo}>Code on GitHub<span class="sr">, {p.name}</span></a>
          </p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="wrap block">
  <h2>Merged into open source</h2>
  <ul class="merged">
    {#each merged as m}
      <li>
        <h3>{m.repo}</h3>
        <p>{m.text}</p>
        <p class="ref"><a href={m.href}>{m.ref}</a><span class="soft">{m.date}</span></p>
      </li>
    {/each}
  </ul>
  <p class="also">
    Smaller ones: {#each small as m, i}{i ? ' and ' : ''}<a href={m.href}>{m.repo}</a>{/each}.
  </p>
</section>

<section class="wrap block">
  <h2>Tools</h2>
  <dl class="tools">
    {#each tools as t}<div><dt>{t.group}</dt><dd>{t.items}</dd></div>{/each}
    <div>
      <dt>Studied</dt>
      <dd><a href="https://www.kaggle.com/certification/badges/sakethbalijepalli/105">AI Agents Intensive, Google and Kaggle, 2025</a></dd>
    </div>
  </dl>
</section>

<Contact />

<style>
  .block { padding-block: clamp(4rem, 9vw, 7.5rem) 0; }

  .hero { background: var(--house); color: var(--house-text); padding-block: clamp(1rem, 2.5vw, 2rem) clamp(2.5rem, 5vw, 4rem); }
  .hero .wrap { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr); gap: clamp(2rem, 5vw, 5rem); align-items: center; }
  .hero h1 { font-size: clamp(3.5rem, 7.4vw, 6.9rem); font-weight: 850; }
  .hero h1 span { display: block; text-wrap: balance; }
  .intro strong { font-weight: 750; }
  .intro > p { margin-top: 1.5rem; font-size: 1.25rem; line-height: 1.45; max-width: 34rem; }
  .actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.75rem; }
  .intro > .aside { font-size: 1.0625rem; }

  .adf { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2.5rem clamp(2rem, 6vw, 6rem); margin-top: 2.5rem; align-items: start; }
  .copy > p { margin-top: 1rem; }
  .adf-name { margin-top: 2rem; }
  .adf-name + .soft { margin-top: 0.3rem; }
  .adf + .adf { margin-top: clamp(3.5rem, 6vw, 5rem); }
  h4 { margin: 0; font: 800 clamp(2rem, 3.4vw, 3rem)/0.95 var(--display); text-wrap: balance; }

  .tickets { display: grid; gap: clamp(1.25rem, 3vw, 2.25rem); margin-top: 2.5rem; }
  .ticket { --r: 15px; display: grid; grid-template-columns: 42% 58%; color: var(--ink); background: var(--stock); position: relative; -webkit-mask: radial-gradient(circle var(--r) at 42% 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--r) at 42% 100%, #0000 98%, #000) bottom / 100% 51% no-repeat; mask: radial-gradient(circle var(--r) at 42% 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--r) at 42% 100%, #0000 98%, #000) bottom / 100% 51% no-repeat; }
  .face, .stub { padding: clamp(1.5rem, 3.5vw, 3rem); }
  .face { display: flex; flex-direction: column; }
  .stub { border-left: 3px dashed var(--ink); margin-block: 26px; padding-block: calc(clamp(1.5rem, 3.5vw, 3rem) - 26px); }
  .face h3 { font-size: clamp(2.75rem, 5vw, 4.5rem); line-height: 0.9; }
  .summary { margin-top: 1rem; font-size: 1.25rem; line-height: 1.4; }
  .stack { margin-top: 1rem; }
  .links { margin-top: auto; padding-top: 1.75rem; display: grid; justify-items: start; }
  .links a { padding-block: 0.5rem; font-weight: 650; }
  .try { margin-bottom: 1.4rem; font-size: 1.125rem; }

  .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: inherit; }
  .half { display: flex; flex-direction: column; background: var(--stock); color: var(--ink); padding: clamp(1.5rem, 3.5vw, 3rem); }
  .half h3 { font-size: clamp(2.25rem, 4vw, 3.5rem); line-height: 0.9; }
  .also { margin-top: 1.25rem; font-size: 1.1875rem; }

  .merged { margin-top: 2.25rem; }
  .merged li { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr) minmax(0, 1fr); gap: 0.25rem 2rem; align-items: baseline; padding: 1.1rem 0; border-top: 1px solid var(--line); }
  .merged p { font-size: 1.1875rem; }
  .ref { display: grid; }
  .merged .ref { font-size: 1.0625rem; }

  .about { display: grid; grid-template-columns: minmax(0, 0.42fr) minmax(0, 1fr); gap: 2.5rem clamp(2rem, 5vw, 5rem); align-items: start; margin-top: clamp(4rem, 7vw, 6rem); }
  .about img { width: 100%; height: auto; position: sticky; top: 1.5rem; }
  .jobs li { display: grid; grid-template-columns: minmax(0, 0.45fr) minmax(0, 1fr); gap: 0.35rem 2rem; padding: 1.4rem 0; border-top: 1px solid var(--line); }
  .jobs li:first-child { padding-top: 0; border: 0; }
  .role { font-weight: 650; }
  .role span { display: block; font-weight: 400; }
  .jobs p + p { margin-top: 0.6rem; }

  .tools { margin-top: 2.25rem; padding-bottom: clamp(4rem, 9vw, 7.5rem); }
  .tools div { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 2.3fr); gap: 0.25rem 2rem; align-items: baseline; padding: 1.1rem 0; border-top: 1px solid var(--line); }
  dt { font: 800 clamp(1.75rem, 2.6vw, 2.25rem)/1 var(--display); }
  dd { font-size: 1.1875rem; }

  @media (max-width: 900px) {
    .hero .wrap, .adf, .about { grid-template-columns: minmax(0, 1fr); }
    .about img { position: static; max-width: 15rem; }
    .jobs li, .pair { grid-template-columns: minmax(0, 1fr); }
    .ticket { display: block; -webkit-mask: none; mask: none; }
    .stub { border-left: 0; border-top: 3px dashed; margin: 0 1.5rem; padding: 1.5rem 0 1.75rem; }
    .links { margin-top: 0; padding-top: 1rem; }
    .merged li, .tools div { grid-template-columns: minmax(0, 1fr); }
  }
</style>
