<!--
	Decorative illustration for a chapter tile on the start page (vocabulary in art.css).
	PLACEHOLDER until each chapter gets its own phased story (PLAN.md, Phase 6): every chapter shows the
	app's idea – code runs line by line, a name appears and an arrow points it at its object in memory.
	While the tile is hovered or focused the phases play in a loop; at rest it shows the finished picture.
-->
<script lang="ts">
	import { range, tr } from './art.ts';
	import { ArtPhases } from './artPhases.svelte.ts';

	let { chapter }: { chapter: string } = $props();

	/** Phases per chapter id; a chapter with its own story adds a branch below and an entry here. */
	const PHASES: Record<string, number> = {};
	const art = new ArtPhases(() => PHASES[chapter] ?? 4);
	const p = $derived(art.phase);

	// Code lines (widths) on the left; the line that runs in phase k is k.
	const LINES = [70, 52, 84, 60];
</script>

<svg class="art" viewBox="0 0 240 120" aria-hidden="true" {@attach art.attach}>
	<rect class="guide" x="10" y="10" width="104" height="100" rx="6" />
	{#each LINES as w, i (i)}
		<rect
			class="t code"
			class:running={p === i}
			x="20"
			y={22 + i * 22}
			width={w}
			height="10"
			rx="3"
		/>
	{/each}
	{#each range(2) as k (k)}
		{@const on = p >= k + 1}
		<g class="t c{k + 1}" style:opacity={on ? 1 : 0} style:transform={tr(on ? 0 : -12)}>
			<rect class="ink" x="130" y={26 + k * 44} width="30" height="16" rx="3" />
			<path class="line" d="M160 {34 + k * 44} L184 {34 + k * 44}" />
			<rect class="soft" x="186" y={22 + k * 44} width="42" height="24" rx="5" />
			<rect class="line" x="186" y={22 + k * 44} width="42" height="24" rx="5" />
		</g>
	{/each}
</svg>

<style>
	.code {
		fill: color-mix(in srgb, var(--ink-2) 35%, transparent);
	}
	.code.running {
		fill: var(--series-2);
	}
</style>
