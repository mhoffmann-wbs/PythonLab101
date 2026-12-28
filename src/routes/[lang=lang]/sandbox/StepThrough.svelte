<!--
	The sandbox's step-through: records a trace of the editor's code in the browser (Pyodide, the
	same tracer as the modules) and shows it in a StepPlayer. The code runs as a new program with
	the sandbox's files; input() reads the lines typed here.
-->
<script lang="ts">
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import Button from '#lib/ui/Button.svelte';
	import RichText from '#lib/ui/RichText.svelte';
	import { t, type Lang } from '#lib/i18n/index.ts';
	import { pythonRunner } from '#lib/python/client.ts';
	import type { Trace, TraceSpec } from '#lib/python/traceTypes.ts';

	let {
		lang,
		getCode,
		files
	}: { lang: Lang; getCode: () => string; files: () => Record<string, string> } = $props();

	let stdin = $state('');
	let busy = $state(false);
	let problem = $state<string | null>(null);
	let shown = $state<{ id: number; spec: TraceSpec; trace: Trace } | null>(null);
	let nextId = 0;

	async function record() {
		const code = getCode();
		const usesInput = /\binput\s*\(/.test(code);
		busy = true;
		problem = null;
		try {
			const outcome = await pythonRunner.run({
				code,
				files: files(),
				stdin: usesInput ? stdin : undefined,
				trace: {}
			});
			if (outcome.trace) shown = { id: nextId++, spec: { code, stdin }, trace: outcome.trace };
			else if (outcome.timedOut)
				problem = t(lang, 'python.timeout', { s: pythonRunner.timeoutMs / 1000 });
			else problem = outcome.error?.traceback ?? t(lang, 'python.error');
		} catch (error) {
			problem = error instanceof Error ? error.message : String(error);
		} finally {
			busy = false;
		}
	}
</script>

<section aria-labelledby="step-h">
	<h2 id="step-h">{t(lang, 'sandbox.stepThrough')}</h2>
	<p class="intro">{t(lang, 'sandbox.stepIntro')}</p>
	<label class="stdin">
		<span>{t(lang, 'sandbox.stepInput')}</span>
		<textarea bind:value={stdin} rows="2" spellcheck="false"></textarea>
	</label>
	<Button variant="primary" onclick={record} disabled={busy}>
		{busy ? t(lang, 'sandbox.stepping') : `▶ ${t(lang, 'sandbox.stepButton')}`}
	</Button>
	<div aria-live="polite">
		{#if problem}
			<p class="problem-label">{t(lang, 'sandbox.stepFailed')}</p>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="problem" tabindex="0">{problem}</pre>
		{/if}
	</div>
	{#if shown}
		{#key shown.id}
			<StepPlayer spec={shown.spec} trace={shown.trace} editable={false} />
		{/key}
		{#if shown.trace.error?.type === 'EOFError'}
			<p class="intro"><RichText inline text={t(lang, 'sandbox.stepNoInput')} /></p>
		{/if}
	{/if}
</section>

<style>
	h2 {
		font-size: 1.1rem;
		margin: 1.5rem 0 0.4rem;
	}
	.intro {
		color: var(--ink-2);
		margin: 0 0 0.6rem;
	}
	.stdin {
		display: grid;
		gap: 0.25rem;
		margin-bottom: 0.6rem;
		font-size: 0.9rem;
		color: var(--ink-2);
	}
	textarea {
		font: 0.88rem var(--mono);
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
	}
	.problem-label {
		margin: 0.75rem 0 0.25rem;
		font-weight: 600;
	}
	.problem {
		margin: 0;
		padding: 0.5rem 0.75rem;
		overflow-x: auto;
		font: 0.88rem var(--mono);
		background: var(--surface-2);
		border-radius: 6px;
	}
</style>
