<script lang="ts">
  import * as env from '$env/static/public';
  import { site } from '$lib/data/site';
  const key = (env as Record<string, string>).PUBLIC_WEB3FORMS_ACCESS_KEY;

  let state: 'idle' | 'sending' | 'sent' | 'failed' = 'idle';
  let copied = false;

  async function submit(e: SubmitEvent) {
    const form = e.currentTarget as HTMLFormElement;
    const body = new FormData(form);
    body.append('access_key', key);
    body.append('subject', `Portfolio message from ${body.get('name')}`);
    state = 'sending';
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body });
      if (!(await res.json()).success) throw new Error();
      state = 'sent';
      form.reset();
    } catch {
      state = 'failed';
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {}
  }
</script>

<section id="contact">
  <div class="wrap grid" class:solo={!key}>
    <div>
      <h2>Hiring for backend work?</h2>
      <p class="lead">I am based in Hyderabad and open to remote and hybrid roles in backend, AI or full stack engineering.</p>
      <p class="mail"><a href="mailto:{site.email}">{site.email}</a></p>
      <button class="button" on:click={copy}><span aria-live="polite">{copied ? 'Copied' : 'Copy email address'}</span></button>
    </div>
    {#if key}
      <form on:submit|preventDefault={submit}>
        <label for="c-name">Your name</label>
        <input id="c-name" name="name" autocomplete="name" required />
        <label for="c-email">Your email</label>
        <input id="c-email" name="email" type="email" autocomplete="email" required />
        <label for="c-message">Message</label>
        <textarea id="c-message" name="message" rows="5" required></textarea>
        <input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <button class="button solid" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
        <p role="status">{state === 'sent' ? 'Message sent. I will reply by email.' : state === 'failed' ? `The message did not go through. Email ${site.email} instead.` : ''}</p>
      </form>
    {/if}
  </div>
</section>

<style>
  section { background: var(--yellow); color: var(--ink); padding-block: clamp(3.5rem, 8vw, 7rem); }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); gap: 2.5rem 5rem; }
  .solo { grid-template-columns: 1fr; }
  .lead { margin-top: 1.25rem; font-size: 1.25rem; }
  .mail { margin: 1.5rem 0 1rem; font: 800 clamp(2rem, 5vw, 3.25rem) / 1 var(--display); }
  form { display: grid; align-content: start; }
  label { font-weight: 650; }
  input:not(.trap), textarea { width: 100%; margin: 0.3rem 0 1rem; padding: 0.7rem 0.8rem; border: 2px solid var(--ink); border-radius: 0; background: #fff; color: var(--ink); font: 1.0625rem/1.4 var(--body); resize: vertical; }
  .trap { position: absolute; left: -999rem; }
  form .button { justify-self: start; }
  [role='status'] { min-height: 1.6em; margin-top: 0.6rem; font-weight: 600; }
</style>
