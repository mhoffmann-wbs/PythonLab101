<!--
	One step of a memory step-through (python/traceTypes.ts): the call frames on the left (Global
	first, the running call last), the objects on the right, and an arrow from every name or item that
	points to an object. Frames and objects are keyed by their stable ids, so they keep their place and
	move (flip) when the layout changes; arrows follow by transitioning their path. Arrows are measured
	from layout offsets (not bounding rects), so they aim at where an object ends up, not where it is
	mid-animation. Below a narrow width the objects go under the frames.
-->
<script lang="ts">
	import { flip } from 'svelte/animate';
	import { onMount, tick } from 'svelte';
	import { currentLang, t } from '#lib/i18n/index.ts';
	import type { HeapObject, TraceStep, Value } from '#lib/python/traceTypes.ts';
	import { bindingKey } from './steps.ts';

	interface Props {
		step: TraceStep;
		/** Names (bindingKey) that are new or point elsewhere since the previous step. */
		changedNames?: Set<string>;
		/** Objects that changed since the previous step. */
		changedObjects?: Set<number>;
		/** Show the objects column (off for a trace that never has an object). */
		objects?: boolean;
	}
	let {
		step,
		changedNames = new Set(),
		changedObjects = new Set(),
		objects = true
	}: Props = $props();
	const lang = $derived(currentLang());
	/** Each view has its own arrowhead: a marker in a hidden view doesn't render elsewhere. */
	const uid = $props.id();
	const head = `memory-head-${uid}`;

	let root: HTMLDivElement;
	let duration = $state(300);
	type Arrow = { key: string; d: string };
	let arrows = $state<Arrow[]>([]);
	let size = $state({ w: 0, h: 0 });

	/** Position of `el` inside the root, from layout offsets (ignores running transforms). */
	function offset(el: HTMLElement) {
		let x = 0;
		let y = 0;
		let node: HTMLElement | null = el;
		while (node && node !== root) {
			x += node.offsetLeft;
			y += node.offsetTop;
			node = node.offsetParent as HTMLElement | null;
		}
		return { x, y, w: el.offsetWidth, h: el.offsetHeight };
	}

	function measure() {
		if (!root) return;
		const objects = Object.fromEntries(
			[...root.querySelectorAll<HTMLElement>('.obj')].map((el) => [el.dataset.id!, el])
		);
		const next: Arrow[] = [];
		for (const ptr of root.querySelectorAll<HTMLElement>('.ptr')) {
			const target = objects[ptr.dataset.to!];
			if (!target) continue;
			const p = offset(ptr);
			const o = offset(target);
			const sx = p.x + p.w / 2;
			const sy = p.y + p.h / 2;
			const ty = o.y + 14;
			let d: string;
			if (sx < o.x - 12) {
				// Into the object's left edge.
				const tx = o.x;
				const bend = Math.max(24, (tx - sx) / 2);
				d = `M${sx},${sy} C${sx + bend},${sy} ${tx - bend},${ty} ${tx},${ty}`;
			} else {
				// From inside an object (or from the left of it): loop round into its right edge.
				const tx = o.x + o.w;
				const out = Math.max(sx, tx) + 28;
				d = `M${sx},${sy} C${out},${sy} ${out},${ty} ${tx},${ty}`;
			}
			next.push({ key: ptr.dataset.key!, d });
		}
		arrows = next;
		size = { w: root.scrollWidth, h: root.scrollHeight };
	}

	$effect(() => {
		void step;
		tick().then(measure);
	});

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0;
		const observer = new ResizeObserver(() => measure());
		observer.observe(root);
		return () => observer.disconnect();
	});

	const header = (o: HeapObject) => {
		switch (o.kind) {
			case 'function':
				return o.builtin ? `built-in function ${o.name}` : `function ${o.name}${o.params ?? ''}`;
			case 'class':
				return `class ${o.name}${o.bases.length ? `(${o.bases.join(', ')})` : ''}`;
			case 'generator':
				return `generator ${o.name}`;
			case 'module':
				return `module ${o.name}`;
			case 'method':
				return `method ${o.name}`;
			default:
				return o.type;
		}
	};
	const indexed = (o: HeapObject) => o.kind === 'list' || o.kind === 'tuple';
</script>

{#snippet value(v: Value | null, key: string)}
	{#if v === null}
		<span class="muted">{t(lang, 'memory.empty')}</span>
	{:else if 'repr' in v}
		<code class="prim">{v.repr}</code>
	{:else}
		<span class="ptr" data-key={key} data-to={v.ref}>
			<span class="visually-hidden">{t(lang, 'memory.pointsTo', { id: v.ref })}</span>
		</span>
	{/if}
{/snippet}

{#snippet rows(list: { name: string; value: Value | null }[], prefix: string, label?: string)}
	{#if label}<div class="sub">{label}</div>{/if}
	<table>
		<tbody>
			{#each list as b (b.name)}
				<tr>
					<th scope="row">{b.name}</th>
					<td>{@render value(b.value, `${prefix}:${b.name}`)}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/snippet}

<div class="memory" bind:this={root}>
	<div class="col">
		<div class="label">{t(lang, 'memory.frames')}</div>
		{#each step.frames as frame, i (frame.id)}
			<div
				role="group"
				class="frame"
				class:active={i === step.frames.length - 1}
				aria-label={frame.name}
				animate:flip={{ duration }}
			>
				<div class="name">{frame.name}</div>
				{#if frame.vars.length}
					<table>
						<tbody>
							{#each frame.vars as b (b.name)}
								<tr class:changed={changedNames.has(bindingKey(frame.id, b.name))}>
									<th scope="row">{b.name}</th>
									<td>{@render value(b.value, `f${frame.id}:${b.name}`)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				{:else}
					<p class="muted">{t(lang, 'memory.noNames')}</p>
				{/if}
			</div>
		{/each}
	</div>
	<div class="col" hidden={!objects}>
		<div class="label">{t(lang, 'memory.objects')}</div>
		{#each step.heap as o (o.id)}
			<div
				class="obj"
				class:changed={changedObjects.has(o.id)}
				data-id={o.id}
				animate:flip={{ duration }}
			>
				<div class="head">
					<code>{header(o)}</code><span class="visually-hidden"> #{o.id}</span>
				</div>
				{#if o.kind === 'list' || o.kind === 'tuple' || o.kind === 'set' || o.kind === 'frozenset'}
					{#if o.items.length}
						<ol class="items">
							{#each o.items as item, j (j)}
								<li>
									{#if indexed(o)}<span class="index">{j}</span>{/if}
									{@render value(item, `o${o.id}:${j}`)}
								</li>
							{/each}
							{#if o.more}<li class="muted">+{o.more}</li>{/if}
						</ol>
					{:else}
						<p class="muted">{t(lang, 'memory.empty')}</p>
					{/if}
				{:else if o.kind === 'dict'}
					{#if o.entries.length}
						<table>
							<tbody>
								{#each o.entries as [k, v], j (j)}
									<tr>
										<th scope="row">{@render value(k, `o${o.id}:k${j}`)}</th>
										<td>{@render value(v, `o${o.id}:v${j}`)}</td>
									</tr>
								{/each}
							</tbody>
						</table>
						{#if o.more}<p class="muted">+{o.more}</p>{/if}
					{:else}
						<p class="muted">{t(lang, 'memory.empty')}</p>
					{/if}
				{:else if o.kind === 'function'}
					{#if o.defaults.length}
						{@render rows(o.defaults, `o${o.id}:d`, t(lang, 'memory.defaults'))}
					{/if}
					{#if o.closure.length}
						{@render rows(o.closure, `o${o.id}:c`, t(lang, 'memory.closure'))}
					{/if}
				{:else if o.kind === 'cell'}
					<div class="single">{@render value(o.value, `o${o.id}`)}</div>
				{:else if o.kind === 'method'}
					{@render rows(
						[
							{ name: 'self', value: o.self },
							{ name: 'function', value: o.function }
						],
						`o${o.id}`
					)}
				{:else if o.kind === 'class' || o.kind === 'instance'}
					{#if o.attrs.length}{@render rows(o.attrs, `o${o.id}`)}{/if}
				{:else if o.kind === 'generator'}
					<p class="muted">
						{t(lang, `memory.gen.${o.state}`)}{#if o.line !== null}
							· {t(lang, 'memory.atLine', { n: o.line })}{/if}
					</p>
					{#if o.locals.length}{@render rows(o.locals, `o${o.id}`)}{/if}
				{:else if o.kind === 'value' || o.kind === 'object'}
					<div class="single"><code class="prim">{o.repr}</code></div>
				{/if}
			</div>
		{:else}
			<p class="muted">{t(lang, 'memory.noObjects')}</p>
		{/each}
	</div>
	<svg class="arrows" width={size.w} height={size.h} aria-hidden="true">
		<defs>
			<marker
				id={head}
				viewBox="0 0 10 10"
				refX="9"
				refY="5"
				markerWidth="7"
				markerHeight="7"
				orient="auto-start-reverse"
			>
				<path d="M0,1 L10,5 L0,9 z" />
			</marker>
		</defs>
		{#each arrows as arrow (arrow.key)}
			<path d={arrow.d} marker-end="url(#{head})" style:transition-duration="{duration}ms" />
		{/each}
	</svg>
</div>

<style>
	.memory {
		position: relative;
		display: grid;
		grid-template-columns: minmax(9rem, max-content) minmax(0, 1fr);
		gap: 1rem 3.5rem;
		font-size: 0.85rem;
		container-type: inline-size;
	}
	@container (max-width: 30rem) {
		.memory {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 34rem) {
		.memory {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.col[hidden] {
		display: none;
	}
	.col {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
		min-width: 0;
	}
	.label {
		margin: 0;
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--muted);
	}
	.frame,
	.obj {
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		padding: 0.3rem 0.5rem 0.4rem;
		min-width: 6rem;
		max-width: 100%;
	}
	.frame {
		min-width: 9rem;
	}
	.frame.active {
		border-color: var(--accent);
		box-shadow: inset 3px 0 0 var(--accent);
	}
	.name {
		font-weight: 600;
		margin: 0 0 0.2rem;
		font-size: 0.8rem;
		color: var(--ink-2);
	}
	.obj.changed {
		border-color: var(--series-4);
		box-shadow: 0 0 0 2px color-mix(in srgb, var(--series-4) 40%, transparent);
	}
	.head {
		margin-bottom: 0.2rem;
		color: var(--ink-2);
		font-size: 0.78rem;
		overflow-wrap: anywhere;
	}
	.sub {
		font-size: 0.72rem;
		color: var(--muted);
		margin-top: 0.2rem;
	}
	table {
		border-collapse: collapse;
	}
	th,
	td {
		padding: 0.1rem 0.35rem;
		text-align: left;
		vertical-align: middle;
		font-family: var(--mono);
		font-weight: 400;
	}
	th {
		color: var(--ink);
		border-right: 1px solid var(--border);
	}
	tr.changed th,
	tr.changed td {
		background: color-mix(in srgb, var(--series-4) 22%, transparent);
	}
	.items {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		margin: 0;
		padding: 0;
	}
	.items li {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 2rem;
		padding: 0.1rem 0.4rem;
		border: 1px solid var(--border);
		margin: 0 -1px -1px 0;
		font-family: var(--mono);
	}
	.index {
		font-size: 0.68rem;
		color: var(--muted);
	}
	.single {
		font-family: var(--mono);
	}
	code.prim {
		font-family: var(--mono);
		white-space: pre;
	}
	.muted {
		color: var(--muted);
		margin: 0;
		font-style: italic;
	}
	.ptr {
		display: inline-block;
		width: 0.6rem;
		height: 0.6rem;
		border-radius: 50%;
		background: var(--accent);
		vertical-align: middle;
	}
	.arrows {
		position: absolute;
		inset: 0 auto auto 0;
		pointer-events: none;
		overflow: visible;
	}
	.arrows path {
		fill: none;
		stroke: var(--accent);
		stroke-width: 1.6;
		transition-property: d;
		transition-timing-function: ease;
	}
	.arrows marker path {
		fill: var(--accent);
		stroke: none;
	}
</style>
