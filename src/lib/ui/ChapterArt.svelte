<!--
	Decorative illustration for a chapter tile on the start page (vocabulary in art.css). Each chapter
	tells a short story in phases (ArtPhases): while the tile is hovered or focused the phases play in a
	loop and CSS transitions animate between them. At rest it shows the last phase, the finished picture.
-->
<script lang="ts">
	import { ART_H, ART_W, polyline, range, tr } from './art.ts';
	import { ArtPhases } from './artPhases.svelte.ts';

	let { chapter }: { chapter: string } = $props();

	const PHASES: Record<string, number> = {
		start: 4,
		values: 4,
		decisions: 5,
		loops: 5,
		text: 5,
		lists: 4,
		collections: 4,
		functions: 5,
		errors: 5,
		stdlib: 4,
		'files-data': 4,
		objects: 4,
		functional: 5,
		craft: 5,
		ecosystem: 4,
		'on-your-computer': 5
	};
	const art = new ArtPhases(() => PHASES[chapter] ?? 1);
	const p = $derived(art.phase);

	// start: code lines (widths) and the output each one prints
	const CODE_W = [46, 36, 52];
	const OUT_W = [64, 40, 76];
	// loops: one bar per round
	const ROUND_H = [18, 34, 50, 66];
	// text: the string, and the slice [2:5]
	const CHARS = ['P', 'y', 't', 'h', 'o', 'n'];
	const inSlice = (i: number) => i >= 2 && i < 5;
	// collections: the dict's keys (colours) and values (widths)
	const KEY_C = [1, 2, 4];
	const VAL_W = [44, 30, 38];
	// functions: the frame on top of the stack (three calls, then one returns)
	const top = $derived(p >= 4 ? 2 : Math.min(p, 3));
	// functional: which items the filter keeps, and their place in the result
	const KEEP = [true, false, true, true, false];
	const RANK = KEEP.map((k, i) => KEEP.slice(0, i).filter(Boolean).length);
	// craft: module lines; each test's state per phase (0 grey, 1 passes, 2 fails)
	const MOD_W = [40, 30, 44, 36];
	const testState = (k: number, ph: number) =>
		k === 0 ? (ph >= 1 ? 1 : 0) : k === 1 ? (ph >= 4 ? 1 : ph >= 2 ? 2 : 0) : ph >= 4 ? 1 : 0;
	// ecosystem: the chart's line
	const CHART = polyline([
		[168, 78],
		[178, 70],
		[188, 72],
		[198, 58],
		[208, 54],
		[218, 46]
	]);
</script>

<svg
	class="art"
	viewBox="0 0 {ART_W} {ART_H}"
	aria-hidden="true"
	focusable="false"
	{@attach art.attach}
>
	{#if chapter === 'start'}
		<!-- a script runs line by line, and each line prints into the terminal -->
		<path class="ink" d="M18,14H74L88,28V106H18Z" />
		<path class="axis" d="M74,14V28H88" />
		{#each CODE_W as w, k (k)}
			<rect
				class="t code"
				class:running={p === k + 1}
				class:ran={p > k + 1}
				x="26"
				y={40 + k * 18}
				width={w}
				height="8"
				rx="3"
			/>
		{/each}
		<path class="axis" d="M96,60H112" />
		<rect class="ink" x="120" y="16" width="104" height="88" rx="6" />
		<rect class="soft" x="120" y="16" width="104" height="14" rx="6" />
		{#each OUT_W as w, k (k)}
			<rect
				class="t fill c3 ox"
				x="132"
				y={42 + k * 18}
				width={w}
				height="8"
				rx="3"
				style:opacity={p > k ? 1 : 0}
				style:transform={p > k ? 'none' : 'scaleX(0)'}
			/>
		{/each}
	{:else if chapter === 'values'}
		<!-- a name points to an object; a second name; then the first name moves to a new object -->
		<rect class="guide" x="134" y="4" width="98" height="108" rx="8" />
		<g class="t" style:opacity={p >= 1 ? 1 : 0} style:transform={tr(p >= 1 ? 0 : -10)}>
			<rect class="ink" x="22" y="24" width="28" height="18" rx="4" />
			<text class="label" x="36" y="37" text-anchor="middle">x</text>
		</g>
		<g class="t" style:opacity={p >= 2 ? 1 : 0} style:transform={tr(p >= 2 ? 0 : -10)}>
			<rect class="ink" x="22" y="74" width="28" height="18" rx="4" />
			<text class="label" x="36" y="87" text-anchor="middle">y</text>
		</g>
		<g class="t c1" style:opacity={p >= 3 ? 0.3 : p >= 1 ? 1 : 0}>
			<rect class="soft" x="150" y="10" width="44" height="24" rx="5" />
			<rect class="line" x="150" y="10" width="44" height="24" rx="5" />
			<text class="label" x="172" y="26" text-anchor="middle">3</text>
		</g>
		<g
			class="t c3 pop-in"
			style:opacity={p >= 3 ? 1 : 0}
			style:transform={p >= 3 ? 'none' : 'scale(0.4)'}
		>
			<rect class="soft" x="150" y="44" width="44" height="24" rx="5" />
			<rect class="line" x="150" y="44" width="44" height="24" rx="5" />
			<text class="label" x="172" y="60" text-anchor="middle">4</text>
		</g>
		<g class="t c4" style:opacity={p >= 2 ? 1 : 0}>
			<rect class="soft" x="150" y="78" width="64" height="24" rx="5" />
			<rect class="line" x="150" y="78" width="64" height="24" rx="5" />
			<text class="label" x="182" y="94" text-anchor="middle">'tea'</text>
		</g>
		<path
			class="t line wire c1"
			pathLength="1"
			d="M50,33C90,33 110,22 148,22"
			style:stroke-dashoffset={p === 1 || p === 2 ? 0 : 1}
		/>
		<path
			class="t line wire c3"
			pathLength="1"
			d="M50,33C90,33 110,56 148,56"
			style:stroke-dashoffset={p >= 3 ? 0 : 1}
		/>
		<path
			class="t line wire c4"
			pathLength="1"
			d="M50,83C100,83 110,90 148,90"
			style:stroke-dashoffset={p >= 2 ? 0 : 1}
		/>
	{:else if chapter === 'decisions'}
		<!-- the program reaches a condition; it is True, so it takes that branch -->
		<path class="axis" d="M120,12V30" />
		<path class="t line c1" class:dim={p >= 3} d="M100,46H50V80" />
		<path class="t line" class:c3={p >= 3} d="M140,46H190V80" />
		<path class="t ink" class:lit={p >= 2} d="M120,30L140,46L120,62L100,46Z" />
		<text class="label" x="75" y="40" text-anchor="middle">False</text>
		<text class="label" x="165" y="40" text-anchor="middle">True</text>
		<rect class="t ink" class:dim={p >= 3} x="26" y="80" width="48" height="24" rx="5" />
		<rect class="t ink" class:lit={p >= 4} x="166" y="80" width="48" height="24" rx="5" />
		<circle
			class="t dot c2"
			cx="120"
			cy="14"
			r="6"
			style:transform={tr(p >= 3 ? 70 : 0, p >= 4 ? 78 : p >= 1 ? 32 : 0)}
		/>
	{:else if chapter === 'loops'}
		<!-- the loop body runs again and again; each round adds one result -->
		<circle class="axis" cx="66" cy="60" r="30" />
		<path class="line c1" d="M60,26L67,30L60,34" />
		<g
			class="t"
			style="transform-box: view-box; transform-origin: 66px 60px"
			style:transform="rotate({p * 360}deg)"
		>
			<circle class="dot c2" cx="66" cy="30" r="6" />
		</g>
		<text class="label" x="66" y="65" text-anchor="middle">{p > 0 ? `i = ${p - 1}` : ''}</text>
		<path class="axis" d="M126,104H226" />
		{#each ROUND_H as h, k (k)}
			<rect
				class="t fill c{k % 2 ? 4 : 1} obot"
				x={132 + k * 24}
				y={104 - h}
				width="16"
				height={h}
				rx="3"
				style:opacity={p > k ? 1 : 0}
				style:transform={p > k ? 'none' : 'scaleY(0)'}
			/>
		{/each}
	{:else if chapter === 'text'}
		<!-- a string is a row of characters with positions; a slice copies some of them out -->
		{#each CHARS as ch, i (i)}
			<rect
				class="t cell"
				class:hot={p >= 2 && inSlice(i)}
				x={30 + i * 30}
				y="14"
				width="26"
				height="26"
				rx="4"
			/>
			<text class="label" x={43 + i * 30} y="32" text-anchor="middle">{ch}</text>
			<text
				class="t label small"
				x={43 + i * 30}
				y="54"
				text-anchor="middle"
				style:opacity={p >= 1 ? 1 : 0}
			>
				{i}
			</text>
		{/each}
		{#each range(3) as j (j)}
			<g
				class="t"
				style:opacity={p >= 3 ? 1 : 0}
				style:transform={tr(0, p >= 3 ? 0 : -58)}
				style:transition-delay="{j * 50}ms"
			>
				<rect
					class="t cell c3"
					class:ok={p >= 4}
					x={90 + j * 30}
					y="72"
					width="26"
					height="26"
					rx="4"
				/>
				<text class="label" x={103 + j * 30} y="90" text-anchor="middle">
					{p >= 4 ? CHARS[j + 2].toUpperCase() : CHARS[j + 2]}
				</text>
			</g>
		{/each}
	{:else if chapter === 'lists'}
		<!-- a second name gets the same list; a change through one name shows through the other -->
		<rect class="t ink" class:lit={p >= 3} x="22" y="20" width="28" height="18" rx="4" />
		<text class="label" x="36" y="33" text-anchor="middle">a</text>
		<g class="t" style:opacity={p >= 1 ? 1 : 0} style:transform={tr(p >= 1 ? 0 : -10)}>
			<rect class="ink" x="22" y="80" width="28" height="18" rx="4" />
			<text class="label" x="36" y="93" text-anchor="middle">b</text>
		</g>
		<path class="line c1" d="M50,29C90,29 100,54 122,56" />
		<path
			class="t line wire c1"
			pathLength="1"
			d="M50,89C90,89 100,64 122,62"
			style:stroke-dashoffset={p >= 1 ? 0 : 1}
		/>
		{#each range(4) as k (k)}
			{@const added = k === 3}
			<g
				class="t oc"
				style:opacity={!added || p >= 2 ? 1 : 0}
				style:transform={!added || p >= 2 ? 'none' : 'scale(0.3)'}
			>
				<rect
					class="t cell"
					class:hot={added && p === 2}
					x={126 + k * 26}
					y="46"
					width="24"
					height="26"
					rx="3"
				/>
				<text class="label" x={138 + k * 26} y="64" text-anchor="middle">{k + 1}</text>
			</g>
		{/each}
	{:else if chapter === 'collections'}
		<!-- a key goes into the dict, finds its row, and the value comes out -->
		<rect class="guide" x="100" y="12" width="126" height="96" rx="8" />
		{#each range(3) as r (r)}
			<rect
				class="t fill c{KEY_C[r]}"
				class:lit-key={r === 1 && p >= 2}
				x="110"
				y={22 + r * 28}
				width="40"
				height="20"
				rx="10"
			/>
			<path class="axis" d="M150,{32 + r * 28}H164" />
			<rect
				class="t cell"
				class:hot={r === 1 && p >= 3}
				x="164"
				y={22 + r * 28}
				width={VAL_W[r]}
				height="20"
				rx="3"
			/>
		{/each}
		<rect
			class="t fill c2"
			x="22"
			y="50"
			width="40"
			height="20"
			rx="10"
			style:opacity={p >= 1 ? 1 : 0}
			style:transform={tr(p >= 1 ? 0 : -16)}
		/>
		<path
			class="t line wire c2"
			pathLength="1"
			d="M64,60H106"
			style:stroke-dashoffset={p >= 2 ? 0 : 1}
		/>
		<rect
			class="t hot"
			x="22"
			y="84"
			width={VAL_W[1]}
			height="20"
			rx="3"
			style:opacity={p >= 3 ? 1 : 0}
			style:transform={tr(p >= 3 ? 0 : 142, p >= 3 ? 0 : -34)}
		/>
	{:else if chapter === 'functions'}
		<!-- each call puts a frame on the stack; then the top one returns its value and goes away -->
		<rect class="ink" x="50" y="88" width="140" height="22" rx="4" />
		<text class="label" x="60" y="103">Global</text>
		{#each range(3) as k (k)}
			{@const n = k + 1}
			{@const on = n <= top}
			<g class="t" style:opacity={on ? 1 : 0} style:transform={tr(0, on ? 0 : -12)}>
				<rect
					class="ink"
					class:lit={n === top}
					x="50"
					y={88 - n * 26}
					width="140"
					height="22"
					rx="4"
				/>
				<rect class="fill c{n % 2 ? 1 : 4}" x="56" y={94 - n * 26} width="22" height="10" rx="3" />
			</g>
		{/each}
		<circle
			class="t dot c3"
			cx="170"
			cy="21"
			r="6"
			style:opacity={p >= 3 ? 1 : 0}
			style:transform={tr(0, p >= 4 ? 26 : 0)}
		/>
	{:else if chapter === 'errors'}
		<!-- a line raises an exception; Python jumps to the except block, which handles it -->
		<rect class="fill c1" x="20" y="16" width="22" height="9" rx="3" />
		<rect
			class="t code"
			class:running={p === 1}
			class:ran={p >= 2}
			x="34"
			y="34"
			width="60"
			height="9"
			rx="3"
		/>
		<rect
			class="t code"
			class:running={p === 2}
			class:failed={p >= 2}
			x="34"
			y="52"
			width="74"
			height="9"
			rx="3"
		/>
		<rect class="t fill c1" class:lit-key={p >= 3} x="20" y="74" width="40" height="9" rx="3" />
		<rect class="t code" class:handled={p >= 4} x="34" y="92" width="56" height="9" rx="3" />
		<path
			class="t line wire bad"
			pathLength="1"
			d="M112,56C134,58 124,78 64,78"
			style:stroke-dashoffset={p >= 3 ? 0 : 1}
		/>
		<g
			class="t bad"
			style:opacity={p >= 2 ? 1 : 0}
			style:transform={tr(p >= 2 ? 0 : -14, p >= 3 ? 22 : 0)}
		>
			<rect class="soft" x="140" y="46" width="84" height="20" rx="4" />
			<rect class="line" x="140" y="46" width="84" height="20" rx="4" />
			<text class="label" x="182" y="60" text-anchor="middle">ValueError</text>
		</g>
	{:else if chapter === 'stdlib'}
		<!-- an import takes a module off the shelf; then the program calls one of its functions -->
		<rect class="guide" x="12" y="6" width="216" height="64" rx="8" />
		<rect
			class="t code"
			class:running={p === 1}
			class:ran={p >= 2}
			x="24"
			y="20"
			width="64"
			height="9"
			rx="3"
		/>
		<rect class="t code" class:running={p >= 3} x="24" y="40" width="92" height="9" rx="3" />
		<path class="axis" d="M12,108H228" />
		{#each range(4) as k (k)}
			{@const moved = k === 0 && p >= 2}
			{#if k === 0}
				<rect class="ghost" x="24" y="82" width="42" height="24" rx="4" />
			{/if}
			<g class="t c{[1, 4, 3, 5][k]}" style:transform={tr(moved ? 138 : 0, moved ? -52 : 0)}>
				<rect class="soft" x={24 + k * 50} y="82" width="42" height="24" rx="4" />
				<rect class="line" x={24 + k * 50} y="82" width="42" height="24" rx="4" />
				{#if k === 0}
					<text class="label" x="45" y="98" text-anchor="middle">math</text>
				{:else}
					<rect class="fill" x={31 + k * 50} y="90" width="28" height="3" rx="1.5" />
					<rect class="fill" x={31 + k * 50} y="96" width="18" height="3" rx="1.5" />
				{/if}
			</g>
		{/each}
		<path
			class="t line wire c1"
			pathLength="1"
			d="M120,44H158"
			style:stroke-dashoffset={p >= 3 ? 0 : 1}
		/>
	{:else if chapter === 'files-data'}
		<!-- lines are read from a file, changed by the program and written into a new file -->
		<path class="ink" d="M14,16H50L62,28V104H14Z" />
		<path class="axis" d="M50,16V28H62" />
		{#each range(3) as k (k)}
			<rect class="line-text" x="22" y={42 + k * 16} width="30" height="6" rx="3" />
		{/each}
		<rect class="ink" x="92" y="30" width="56" height="60" rx="8" />
		<path class="guide" d="M178,16H214L226,28V104H178Z" />
		<g class="t" style:opacity={p >= 3 ? 1 : 0}>
			<path class="ink" d="M178,16H214L226,28V104H178Z" />
			<path class="axis" d="M214,16V28H226" />
		</g>
		{#each range(3) as k (k)}
			<rect
				class="t line-text"
				class:done={p >= 2}
				x="105"
				y={45 + k * 13}
				width="30"
				height="6"
				rx="3"
				style:opacity={p >= 1 ? 1 : 0}
				style:transform={tr(p >= 3 ? 81 : p >= 1 ? 0 : -83, p >= 3 || p < 1 ? k * 3 - 3 : 0)}
				style:transition-delay="{k * 60}ms"
			/>
		{/each}
	{:else if chapter === 'objects'}
		<!-- a class is the plan; each instance gets its own attributes; a method changes one of them -->
		<rect class="guide" x="18" y="14" width="70" height="92" rx="6" />
		<rect class="fill c1" x="26" y="22" width="54" height="12" rx="3" />
		<rect class="null" x="26" y="44" width="54" height="10" rx="2" />
		<rect class="null" x="26" y="62" width="54" height="10" rx="2" />
		<rect class="fill c4" x="26" y="84" width="40" height="10" rx="3" />
		{#each range(2) as k (k)}
			{@const on = p >= k + 1}
			<g class="t" style:opacity={on ? 1 : 0} style:transform={tr(on ? 0 : -40)}>
				<path class="axis" d="M92,{34 + k * 52}H126" />
				<rect class="ink" x="128" y={12 + k * 52} width="96" height="44" rx="5" />
				<rect class="soft c1" x="136" y={19 + k * 52} width="40" height="8" rx="3" />
				<rect class="cell" x="136" y={32 + k * 52} width={k ? 30 : 60} height="7" rx="2" />
				<rect class="cell" x="136" y={43 + k * 52} width={k ? 52 : 40} height="7" rx="2" />
			</g>
		{/each}
		<rect
			class="t hot ox"
			x="136"
			y="84"
			width="72"
			height="7"
			rx="2"
			style:opacity={p >= 3 ? 1 : 0}
			style:transform={p >= 3 ? 'none' : `scaleX(${30 / 72})`}
		/>
	{:else if chapter === 'functional'}
		<!-- filter drops some items, map changes the rest, and the results close ranks in a new list -->
		<path class="guide" d="M70,10V104" />
		<path class="t line c3" d="M156,10V104" />
		<text class="label" x="70" y="117" text-anchor="middle">filter</text>
		<text class="label" x="156" y="117" text-anchor="middle">map</text>
		{#each KEEP as keep, k (k)}
			<rect
				class="t fill oc"
				class:c3={p >= 3 && keep}
				class:bad={p >= 1 && !keep}
				x="30"
				y={14 + k * 19}
				width="16"
				height="14"
				rx={p >= 3 && keep ? 7 : 3}
				style:opacity={!keep && p >= 2 ? 0 : 1}
				style:transform={tr(
					p >= 3 && keep ? 156 : p >= 2 && keep ? 76 : 0,
					p >= 4 && keep ? (RANK[k] - k) * 19 : 0
				)}
				style:transition-delay="{k * 40}ms"
			/>
		{/each}
	{:else if chapter === 'craft'}
		<!-- the tests run; one fails, a line of the code is fixed, and now every test passes -->
		<path class="ink" d="M18,14H64L76,26V104H18Z" />
		<path class="axis" d="M64,14V26H76" />
		{#each MOD_W as w, k (k)}
			<rect
				class="t line-text"
				class:reading={k === 2 && p >= 3}
				x="26"
				y={36 + k * 15}
				width={k === 2 && p >= 3 ? 34 : w}
				height="7"
				rx="3"
			/>
		{/each}
		{#each range(3) as k (k)}
			{@const s = testState(k, p)}
			<circle
				class="t status"
				class:ok={s === 1}
				class:no={s === 2}
				cx="112"
				cy={32 + k * 28}
				r="8"
			/>
			<rect class="line-text" x="128" y={28 + k * 28} width={[80, 64, 72][k]} height="8" rx="3" />
		{/each}
	{:else if chapter === 'ecosystem'}
		<!-- packages stack on Python: arrays, then tables, then a chart -->
		<g class="c1">
			<rect class="soft" x="20" y="88" width="200" height="20" rx="4" />
			<rect class="line" x="20" y="88" width="200" height="20" rx="4" />
			<text class="label" x="120" y="102" text-anchor="middle">Python</text>
		</g>
		<g class="t c4" style:opacity={p >= 1 ? 1 : 0} style:transform={tr(0, p >= 1 ? 0 : -20)}>
			{#each range(6) as i (i)}
				<rect
					class="fill"
					x={24 + (i % 3) * 19}
					y={58 + Math.floor(i / 3) * 14}
					width="16"
					height="11"
					rx="2"
				/>
			{/each}
		</g>
		<g class="t c3" style:opacity={p >= 2 ? 1 : 0} style:transform={tr(0, p >= 2 ? 0 : -20)}>
			<rect class="fill" x="90" y="44" width="62" height="10" rx="2" />
			{#each range(3) as r (r)}
				<rect class="cell" x="90" y={57 + r * 9} width="62" height="7" rx="2" />
			{/each}
		</g>
		<g class="t" style:opacity={p >= 3 ? 1 : 0}>
			<path class="axis" d="M164,40V84H222" />
			<path
				class="t line wire c2"
				pathLength="1"
				d={CHART}
				style:stroke-dashoffset={p >= 3 ? 0 : 1}
			/>
		</g>
	{:else if chapter === 'on-your-computer'}
		<!-- in a terminal: create a virtual environment, then install packages into it -->
		<rect class="ink" x="14" y="12" width="132" height="96" rx="6" />
		<rect class="soft" x="14" y="12" width="132" height="14" rx="6" />
		{#each range(2) as k (k)}
			{@const typed = p >= (k ? 3 : 1)}
			<text class="label" x="22" y={48 + k * 26}>$</text>
			<rect
				class="t cmd ox"
				x="34"
				y={39 + k * 26}
				width={k ? 80 : 96}
				height="9"
				rx="3"
				style:transform={typed ? 'none' : 'scaleX(0)'}
			/>
		{/each}
		<rect
			class="t fill c3 ox"
			x="34"
			y="94"
			width="56"
			height="6"
			rx="3"
			style:opacity={p >= 4 ? 1 : 0}
		/>
		<g class="t" style:opacity={p >= 2 ? 1 : 0} style:transform={tr(p >= 2 ? 0 : -12)}>
			<path class="ink" d="M160,44H182L188,50H226V104H160Z" />
			<text class="label" x="193" y="36" text-anchor="middle">.venv</text>
		</g>
		{#each range(3) as k (k)}
			<rect
				class="t fill c{[1, 4, 5][k]}"
				x={168 + k * 18}
				y="80"
				width="14"
				height="14"
				rx="2"
				style:opacity={p >= 4 ? 1 : 0}
				style:transform={tr(0, p >= 4 ? 0 : -30)}
				style:transition-delay="{k * 80}ms"
			/>
		{/each}
	{/if}
</svg>

<style>
	.code,
	.line-text {
		fill: color-mix(in srgb, var(--ink-2) 40%, transparent);
	}
	.code.running,
	.line-text.reading {
		fill: var(--series-2);
	}
	.code.ran {
		fill: color-mix(in srgb, var(--series-2) 35%, transparent);
	}
	.code.failed {
		fill: var(--critical);
	}
	.code.handled,
	.line-text.done {
		fill: var(--series-3);
	}
	.cmd {
		fill: var(--ink-2);
	}
	.status:not(.ok, .no) {
		fill: color-mix(in srgb, var(--ink-2) 30%, transparent);
	}
	.dim {
		opacity: 0.3;
	}
	.lit-key {
		fill: var(--series-2);
	}
	.small {
		font-size: 10px;
	}
	.obot {
		transform-origin: 50% 100%;
	}
	.pop-in {
		transform-origin: 172px 56px;
		transform-box: view-box;
	}
</style>
