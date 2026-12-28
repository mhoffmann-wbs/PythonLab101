<!--
	One mission: task, editor, "Check my program", the report per run or call, hints, solution and
	start over. The editor's Run is for trying things (input() asks as usual); the check runs the
	program again through the same worker with the mission's inputs or calls (missions/check.ts).
	Your latest code is saved in localStorage.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import RichText from '#lib/ui/RichText.svelte';
	import Button from '#lib/ui/Button.svelte';
	import { t, type Lang } from '#lib/i18n/index.ts';
	import {
		checkMission,
		type CheckReport,
		type CheckRow,
		type Detail
	} from '#lib/missions/check.ts';
	import { progress } from '#lib/missions/progress.svelte.ts';
	import type { Mission } from '#lib/missions/types.ts';
	import { missionHref, missionsHref } from '#lib/paths.ts';
	import { pythonRunner } from '#lib/python/client.ts';
	import { TIMEOUT_TYPE, explainError } from '#lib/python/explain.ts';
	import type { RunRequest, RunResult } from '#lib/python/protocol.ts';

	let { mission, next, lang }: { mission: Mission; next?: Mission; lang: Lang } = $props();

	let panel = $state<PythonPanel>();
	let hintsShown = $state(0);
	let showSolution = $state(false);
	let checking = $state(false);
	let report = $state<CheckReport | null>(null);
	let restarted = $state(false);
	let failed = $state<string | null>(null);

	onMount(() => {
		progress.load();
		const saved = progress.code(mission.id);
		if (saved !== undefined) panel?.setCode(saved, false);
	});

	const solved = $derived(progress.isSolved(mission.id));
	const checkCount = $derived(
		mission.kind === 'function' ? mission.checks.length : mission.cases.length
	);
	const note = $derived(
		mission.kind === 'function'
			? t(lang, 'missions.noteFunction', { n: checkCount })
			: checkCount > 1
				? t(lang, 'missions.noteIo', { n: checkCount })
				: t(lang, 'missions.noteIoOne')
	);
	const programError = $derived(report?.error && mission.kind === 'function' ? report.error : null);
	const explanation = $derived(programError ? explainError(programError, lang) : null);

	/** The check's runs, one after another; after a timeout the rest would time out too. */
	async function runAll(reqs: RunRequest[]): Promise<RunResult[]> {
		const out: RunResult[] = [];
		for (const req of reqs) {
			// A program in the editor waiting for input would hold up the check: end its input.
			if (pythonRunner.waitingForInput) pythonRunner.provideInput(null);
			const result = await pythonRunner.run(req);
			out.push(result);
			if (result.timedOut) {
				while (out.length < reqs.length) out.push(result);
				break;
			}
		}
		return out;
	}

	async function check() {
		if (checking || !panel) return;
		checking = true;
		restarted = false;
		failed = null;
		try {
			report = await checkMission(mission, panel.getCode(), runAll);
			if (report.passed) progress.solve(mission.id);
		} catch (error) {
			report = null;
			failed = error instanceof Error ? error.message : String(error);
		} finally {
			checking = false;
		}
	}

	function useSolution() {
		panel?.setCode(mission.solution);
		progress.saveCode(mission.id, mission.solution);
	}

	function restart() {
		progress.restart(mission.id);
		panel?.setCode(mission.starter, false);
		hintsShown = 0;
		showSolution = false;
		report = null;
		failed = null;
		restarted = true;
	}

	function rowLabel(row: CheckRow, i: number): string {
		if (row.call !== null) return row.call;
		if (row.stdin)
			return t(lang, 'missions.input', { lines: row.stdin.trimEnd().split('\n').join(' ⏎ ') });
		return checkCount > 1 ? t(lang, 'missions.runN', { n: i + 1 }) : t(lang, 'missions.run');
	}

	const code = (s: string) => '`' + s.replaceAll('`', "'") + '`';
	/** Output as the report shows it: at most 30 lines. */
	function shown(s: string): string {
		const lines = s.trimEnd().split('\n');
		if (lines.length === 1 && lines[0] === '') return t(lang, 'missions.nothing');
		return lines.length > 30 ? [...lines.slice(0, 30), '…'].join('\n') : lines.join('\n');
	}

	function detailText(d: Exclude<Detail, { kind: 'printed' | 'fileText' }>): string {
		switch (d.kind) {
			case 'raised':
				return t(lang, 'missions.raised', { error: code(d.error) });
			case 'timeout':
				return t(lang, 'missions.timeout', { s: pythonRunner.timeoutMs / 1000 });
			case 'raisedInstead':
				return t(lang, 'missions.raisedInstead', {
					error: code(d.error),
					expected: code(d.expected)
				});
			case 'notRaised':
				return t(lang, 'missions.notRaised', { expected: code(d.expected) });
			case 'returned':
				return t(lang, 'missions.returned', { got: code(d.got), want: code(d.want) });
			case 'wrongType':
				return t(lang, 'missions.wrongType', { got: code(d.got), want: code(d.want) });
			case 'missingFile':
				return t(lang, 'missions.missingFile', { name: code(d.name) });
		}
	}
</script>

<section aria-labelledby="task-h" class="task">
	<h2 id="task-h" class="visually-hidden">{t(lang, 'missions.task')}</h2>
	<RichText text={mission.task[lang]} />
</section>

<PythonPanel
	bind:this={panel}
	code={mission.starter}
	files={mission.files}
	label={t(lang, 'missions.editor')}
	oncodechange={(text) => progress.saveCode(mission.id, text)}
/>

<section class="check" aria-label={t(lang, 'missions.check')}>
	<div class="bar">
		<Button variant="primary" onclick={check} disabled={checking}>
			{checking ? t(lang, 'missions.checking') : t(lang, 'missions.check')}
		</Button>
		<small>{note}</small>
	</div>

	<div aria-live="polite">
		{#if restarted}
			<p class="msg">{t(lang, 'missions.restartDone')}</p>
		{/if}
		{#if failed}
			<p class="msg bad">{failed}</p>
		{/if}
		{#if report && !checking}
			{@const passedCount = report.rows.filter((r) => r.passed).length}
			<p class="msg" class:good={report.passed} class:bad={!report.passed}>
				{#if report.passed}
					<span aria-hidden="true">✓</span> {t(lang, 'missions.passed')}
				{:else if programError}
					{t(lang, 'missions.programError')}
				{:else}
					{t(lang, 'missions.failed', { passed: passedCount, n: report.rows.length })}
				{/if}
			</p>
			{#if programError}
				{#if programError.type === TIMEOUT_TYPE}
					<p>{t(lang, 'python.timeout', { s: pythonRunner.timeoutMs / 1000 })}</p>
				{:else}
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<pre class="out" tabindex="0">{programError.traceback.trimEnd()}</pre>
				{/if}
				{#if explanation}
					<div class="explain">
						<strong>{explanation.title}</strong>
						<p>{explanation.text}</p>
					</div>
				{/if}
			{/if}
			{#if report.rows.length}
				<ul class="rows">
					{#each report.rows as row, i (i)}
						<li class:passed={row.passed}>
							<span class="mark" aria-hidden="true">{row.passed ? '✓' : '✗'}</span>
							<div>
								<span class="label">
									{#if row.call !== null}<code>{row.call}</code>{:else}{rowLabel(row, i)}{/if}
									<span class="visually-hidden">
										({t(lang, row.passed ? 'missions.passMark' : 'missions.failMark')})
									</span>
								</span>
								{#each row.details as d, j (j)}
									{#if d.kind === 'printed' || d.kind === 'fileText'}
										<div class="compare">
											<div>
												<span>
													{#if d.kind === 'fileText'}
														<RichText
															inline
															text={t(lang, 'missions.fileText', { name: code(d.name) })}
														/>
													{:else}
														{t(lang, 'missions.printed')}
													{/if}
												</span>
												<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
												<pre class="out" tabindex="0">{shown(d.got)}</pre>
											</div>
											<div>
												<span>{t(lang, 'missions.expected')}</span>
												<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
												<pre class="out" tabindex="0">{shown(d.want)}</pre>
											</div>
										</div>
									{:else}
										<p class="detail"><RichText inline text={detailText(d)} /></p>
									{/if}
								{/each}
							</div>
						</li>
					{/each}
				</ul>
			{/if}
		{/if}
	</div>
</section>

<div class="after" aria-live="polite">
	{#if solved && report?.passed}
		<div class="success panel">
			<h2>{t(lang, 'missions.success')}</h2>
			<RichText text={mission.success[lang]} />
			{#if next}
				<a class="button primary" href={missionHref(lang, next.id)}>
					{t(lang, 'missions.next', { title: next.title[lang] })} →
				</a>
			{:else}
				<a class="button" href={missionsHref(lang)}>{t(lang, 'missions.allDone')}</a>
			{/if}
		</div>
	{/if}
</div>

<section aria-labelledby="hints-h">
	<h2 id="hints-h">{t(lang, 'missions.hints')}</h2>
	{#if hintsShown}
		<ol class="hints">
			{#each mission.hints.slice(0, hintsShown) as h, i (i)}
				<li><RichText text={h[lang]} inline /></li>
			{/each}
		</ol>
	{/if}
	<div class="actions">
		{#if hintsShown < mission.hints.length}
			<Button onclick={() => hintsShown++}>
				{hintsShown
					? t(lang, 'missions.anotherHint', { shown: hintsShown, n: mission.hints.length })
					: t(lang, 'missions.hint')}
			</Button>
		{/if}
		<Button aria-expanded={showSolution} onclick={() => (showSolution = !showSolution)}>
			{t(lang, showSolution ? 'missions.hideSolution' : 'missions.solution')}
		</Button>
		<Button onclick={restart}>{t(lang, 'missions.restart')}</Button>
	</div>
	{#if showSolution}
		<div class="solution">
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="out" tabindex="0">{mission.solution.trimEnd()}</pre>
			<Button onclick={useSolution}>{t(lang, 'missions.useCode')}</Button>
		</div>
	{/if}
</section>

<style>
	.task :global(p) {
		font-size: 1.05rem;
	}
	h2 {
		font-size: 1.1rem;
		margin: 1.75rem 0 0.6rem;
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	.bar small {
		color: var(--ink-2);
		flex: 1 1 18rem;
	}
	.msg {
		margin: 0.9rem 0 0.5rem;
		padding: 0.5rem 0.8rem;
		border-left: 3px solid var(--border);
		background: var(--surface-2);
	}
	.msg.good {
		border-left-color: var(--good);
		background: color-mix(in srgb, var(--good) 10%, transparent);
		font-weight: 600;
	}
	.msg.bad {
		border-left-color: var(--series-2);
		background: color-mix(in srgb, var(--series-2) 8%, transparent);
	}
	.rows {
		list-style: none;
		padding: 0;
		margin: 0.5rem 0 0;
		display: grid;
		gap: 0.6rem;
	}
	.rows li {
		display: flex;
		gap: 0.6rem;
		align-items: baseline;
	}
	.rows li > div {
		min-width: 0;
		flex: 1;
	}
	.mark {
		flex: none;
		width: 1.2rem;
		font-weight: 700;
		color: var(--series-2);
	}
	.passed .mark {
		color: var(--good);
	}
	.label {
		font-weight: 600;
	}
	.detail {
		margin: 0.2rem 0 0;
	}
	.compare {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		gap: 0.5rem;
		margin-top: 0.3rem;
	}
	.compare span {
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.out {
		margin: 0.2rem 0 0;
		padding: 0.5rem 0.75rem;
		overflow-x: auto;
		font: 0.88rem/1.45 var(--mono);
		background: var(--surface-2);
		border-radius: 6px;
	}
	.explain {
		margin-top: 0.5rem;
		padding: 0.5rem 0.8rem;
		border-left: 3px solid var(--accent);
	}
	.explain p {
		margin: 0.25rem 0 0;
	}
	.after:empty {
		display: none;
	}
	.success {
		margin-top: 1.25rem;
		padding: 1rem 1.2rem;
		border-color: var(--good);
	}
	.success h2 {
		margin-top: 0;
	}
	.actions {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.button {
		display: inline-block;
		font: 600 0.9rem var(--font);
		padding: 0.45rem 0.9rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		text-decoration: none;
	}
	.button:hover {
		border-color: var(--accent);
	}
	.button.primary {
		background: var(--accent-fill);
		border-color: var(--accent-fill);
		color: var(--accent-ink);
	}
	.hints {
		margin: 0 0 0.75rem;
		padding-left: 1.4rem;
		display: grid;
		gap: 0.4rem;
	}
	.solution {
		margin-top: 1rem;
		display: grid;
		gap: 0.5rem;
		justify-items: start;
	}
	.solution pre {
		justify-self: stretch;
	}
</style>
