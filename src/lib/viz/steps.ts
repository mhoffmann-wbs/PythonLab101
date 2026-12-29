// Pure helpers for the memory step-through (grown from PCAP_prep's visualizer/trace.ts): what a step
// means in one or two sentences, what changed since the previous step, and the output so far.
// Sentences mark code with `backticks` (StepPlayer renders them as <code>).
import type { Lang } from '#lib/i18n/langs.ts';
import type { HeapObject, Trace, TraceFrame, TraceStep, Value } from '#lib/python/traceTypes.ts';

/** Key of a name in a frame, stable across steps: `${frameId}:${name}`. */
export const bindingKey = (frameId: number, name: string) => `${frameId}:${name}`;

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function bindings(step: TraceStep): Map<string, Value> {
	const map = new Map<string, Value>();
	for (const frame of step.frames)
		for (const b of frame.vars) map.set(bindingKey(frame.id, b.name), b.value);
	return map;
}

/** Names that are new or point elsewhere than in the previous step. Nothing on the first step. */
export function changedBindings(trace: Trace, index: number): Set<string> {
	if (index === 0) return new Set();
	const before = bindings(trace.steps[index - 1]!);
	const changed = new Set<string>();
	for (const [key, value] of bindings(trace.steps[index]!))
		if (!before.has(key) || !same(before.get(key), value)) changed.add(key);
	return changed;
}

const contents = (o: HeapObject) => ({ ...o, id: 0 });

/** Ids of objects that existed in the previous step and changed (a list got an item, …). */
export function changedObjects(trace: Trace, index: number): Set<number> {
	if (index === 0) return new Set();
	const before = new Map(trace.steps[index - 1]!.heap.map((o) => [o.id, o]));
	const changed = new Set<number>();
	for (const o of trace.steps[index]!.heap) {
		const old = before.get(o.id);
		if (old && !same(contents(old), contents(o))) changed.add(o.id);
	}
	return changed;
}

/** Everything printed up to and including the step. */
export function outputUpTo(trace: Trace, index: number): string {
	return trace.steps
		.slice(0, index + 1)
		.map((s) => s.out)
		.join('');
}

/** The line that ran just before the step (drawn as "just ran"), if any. */
export function previousLine(trace: Trace, index: number): number | null {
	for (let i = index - 1; i >= 0; i--) {
		const { line, event } = trace.steps[i]!;
		if (event === 'line' && line !== null) return line;
	}
	return null;
}

const KIND: Record<Lang, Record<string, string>> = {
	en: {
		list: 'list',
		tuple: 'tuple',
		set: 'set',
		frozenset: 'frozenset',
		dict: 'dict',
		function: 'function',
		cell: 'cell',
		method: 'method',
		class: 'class',
		generator: 'generator',
		module: 'module'
	},
	de: {
		list: 'Liste',
		tuple: 'Tupel',
		set: 'Menge',
		frozenset: 'Frozenset',
		dict: 'Dictionary',
		function: 'Funktion',
		cell: 'Zelle',
		method: 'Methode',
		class: 'Klasse',
		generator: 'Generator',
		module: 'Modul'
	}
};
// German articles (nominative) for "die Liste", "das Dictionary", "der Generator", …
const DE_ARTICLE: Record<string, 'der' | 'die' | 'das'> = {
	list: 'die',
	tuple: 'das',
	set: 'die',
	frozenset: 'das',
	dict: 'das',
	function: 'die',
	cell: 'die',
	method: 'die',
	class: 'die',
	generator: 'der',
	module: 'das',
	instance: 'das',
	value: 'das',
	object: 'das'
};

/** "list", "Dog object", "the object `301`" – the object's kind in words. */
function noun(o: HeapObject, lang: Lang): string {
	if (o.kind === 'instance') return lang === 'en' ? `${o.type} object` : `${o.type}-Objekt`;
	if (o.kind === 'value' || o.kind === 'object')
		return lang === 'en' ? `${o.type} object \`${o.repr}\`` : `${o.type}-Objekt \`${o.repr}\``;
	return KIND[lang][o.kind] ?? o.type;
}

const article = (o: HeapObject, definite: boolean, lang: Lang) => {
	if (lang === 'en') return definite ? 'the' : /^[aeiou]/i.test(noun(o, lang)) ? 'an' : 'a';
	// Indefinite articles appear after "auf", "gibt … zurück", "liefert": accusative.
	const def = DE_ARTICLE[o.kind] ?? 'das';
	if (definite) return def;
	return def === 'die' ? 'eine' : def === 'der' ? 'einen' : 'ein';
};

/** Other names (in any frame) that point to the object. */
function otherNames(step: TraceStep, id: number, except: string): string[] {
	const names: string[] = [];
	for (const frame of step.frames)
		for (const b of frame.vars)
			if ('ref' in b.value && b.value.ref === id && b.name !== except) names.push(b.name);
	return names;
}

function valueText(step: TraceStep, value: Value, name: string, isNew: boolean, lang: Lang) {
	if ('repr' in value) return `\`${value.repr}\``;
	const o = step.heap.find((x) => x.id === value.ref);
	if (!o) return '…';
	const others = otherNames(step, o.id, name);
	if (others.length) {
		const who = `\`${others[0]}\``;
		return lang === 'en'
			? `the same ${noun(o, lang)} as ${who}`
			: `${o.kind === 'generator' ? 'denselben' : DE_ARTICLE[o.kind] === 'die' ? 'dieselbe' : 'dasselbe'} ${noun(o, lang)} wie ${who}`;
	}
	if (isNew)
		return lang === 'en'
			? `a new ${noun(o, lang)}`
			: `${o.kind === 'generator' ? 'einen neuen' : DE_ARTICLE[o.kind] === 'die' ? 'eine neue' : 'ein neues'} ${noun(o, lang)}`;
	return `${article(o, false, lang)} ${noun(o, lang)}`;
}

/** Names (innermost frame first) that point to the object. */
function namesFromInside(step: TraceStep, id: number): string[] {
	const names: string[] = [];
	for (const frame of [...step.frames].reverse())
		for (const b of frame.vars) if ('ref' in b.value && b.value.ref === id) names.push(b.name);
	return names;
}

/** "`count` is now `5`" for the attributes of an instance or a class that are new or changed. */
function attrChanges(step: TraceStep, old: HeapObject, o: HeapObject, lang: Lang): string[] {
	if (o.kind !== 'instance' && o.kind !== 'class') return [];
	if (old.kind !== o.kind) return [];
	const owner = o.kind === 'class' ? o.name : namesFromInside(step, o.id)[0];
	if (!owner) return [];
	const before = new Map(old.attrs.map((b) => [b.name, b.value]));
	const out: string[] = [];
	for (const b of o.attrs) {
		if (before.has(b.name) && same(before.get(b.name), b.value)) continue;
		const v = b.value;
		const target = 'ref' in v ? step.heap.find((x) => x.id === v.ref) : null;
		if (target?.kind === 'function') continue;
		const isNew = target ? !before.has(b.name) : false;
		const what = valueText(step, b.value, '', isNew, lang);
		const attr = `\`${owner}.${b.name}\``;
		if (lang === 'en')
			out.push('ref' in b.value ? `${attr} now points to ${what}.` : `${attr} is now ${what}.`);
		else
			out.push(
				'ref' in b.value ? `${attr} zeigt jetzt auf ${what}.` : `${attr} ist jetzt ${what}.`
			);
	}
	return out;
}

/** "`__init__()` is called …" with what `self` is, for a method call on an object. */
function enteredText(trace: Trace, index: number, f: TraceFrame, lang: Lang): string {
	const step = trace.steps[index]!;
	const prev = trace.steps[index - 1]!;
	const self = f.vars.find((b) => b.name === 'self')?.value;
	const o = self && 'ref' in self ? step.heap.find((x) => x.id === self.ref) : undefined;
	if (o?.kind === 'instance') {
		const made = !prev.heap.some((x) => x.id === o.id);
		if (made && f.name === '__init__')
			return lang === 'en'
				? `A new ${noun(o, lang)} is made, and \`__init__()\` is called to set it up: \`self\` points to it.`
				: `Ein neues ${noun(o, lang)} entsteht, und \`__init__()\` wird aufgerufen, um es einzurichten: \`self\` zeigt darauf.`;
		// Name the object as the caller does: the frame below this one first, then outer frames.
		const outer = step.frames.slice(0, step.frames.indexOf(f)).reverse();
		const owner = outer
			.flatMap((g) => g.vars)
			.find((b) => 'ref' in b.value && b.value.ref === o.id)?.name;
		if (owner === 'self')
			return lang === 'en'
				? `\`${f.name}()\` is called on the same ${noun(o, lang)}: a new frame holds its names, and \`self\` points to that object again.`
				: `\`${f.name}()\` wird auf demselben ${noun(o, lang)} aufgerufen: Ein neuer Frame hält ihre Namen, und \`self\` zeigt wieder auf dieses Objekt.`;
		if (owner)
			return lang === 'en'
				? `\`${owner}.${f.name}()\` is called: a new frame holds its names, and \`self\` points to the same ${noun(o, lang)} as \`${owner}\`.`
				: `\`${owner}.${f.name}()\` wird aufgerufen: Ein neuer Frame hält ihre Namen, und \`self\` zeigt auf dasselbe ${noun(o, lang)} wie \`${owner}\`.`;
	}
	return lang === 'en'
		? `\`${f.name}()\` is called: a new frame holds its names.`
		: `\`${f.name}()\` wird aufgerufen: Ein neuer Frame hält ihre Namen.`;
}

/** What the previous step did, as up to three short sentences. */
function effects(trace: Trace, index: number, lang: Lang): string[] {
	if (index === 0) return [];
	const prev = trace.steps[index - 1]!;
	const step = trace.steps[index]!;
	const out: string[] = [];
	const prevFrames = new Set(prev.frames.map((f) => f.id));
	const entered = step.frames.filter((f) => !prevFrames.has(f.id));
	for (const f of entered) {
		// A generator's frame comes back when it resumes.
		const resumed = trace.steps.slice(0, index).some((s) => s.frames.some((g) => g.id === f.id));
		out.push(
			resumed
				? lang === 'en'
					? `\`${f.name}\` resumes where it paused.`
					: `\`${f.name}\` macht weiter, wo er pausiert hat.`
				: enteredText(trace, index, f, lang)
		);
	}
	if (entered.length) return out;

	const before = bindings(prev);
	const newIds = new Set(step.heap.map((o) => o.id));
	for (const o of prev.heap) newIds.delete(o.id);
	const rebound = new Set<number>();
	for (const frame of step.frames)
		for (const b of frame.vars) {
			const key = bindingKey(frame.id, b.name);
			const old = before.get(key);
			if (old && same(old, b.value)) continue;
			if ('ref' in b.value) rebound.add(b.value.ref);
			const isNew = 'ref' in b.value && newIds.has(b.value.ref);
			const what = valueText(step, b.value, b.name, isNew, lang);
			const points = 'ref' in b.value;
			if (lang === 'en')
				out.push(points ? `\`${b.name}\` now points to ${what}.` : `\`${b.name}\` is now ${what}.`);
			else
				out.push(
					points ? `\`${b.name}\` zeigt jetzt auf ${what}.` : `\`${b.name}\` ist jetzt ${what}.`
				);
		}
	const prevHeap = new Map(prev.heap.map((o) => [o.id, o]));
	for (const id of changedObjects(trace, index)) {
		const o = step.heap.find((x) => x.id === id)!;
		const attrs = attrChanges(step, prevHeap.get(id)!, o, lang);
		if (attrs.length) {
			out.push(...attrs);
			continue;
		}
		if (rebound.has(id)) continue;
		if (o.kind === 'function' || o.kind === 'class' || o.kind === 'generator') continue;
		const names = otherNames(step, id, '');
		const via = names.length
			? lang === 'en'
				? ` that \`${names[0]}\` points to`
				: `, auf ${DE_ARTICLE[o.kind] === 'die' ? 'die' : DE_ARTICLE[o.kind] === 'der' ? 'den' : 'das'} \`${names[0]}\` zeigt,`
			: '';
		out.push(
			lang === 'en'
				? `The ${noun(o, lang)}${via} changed.`
				: `${article(o, true, lang).replace(/^d/, 'D')} ${noun(o, lang)}${via} hat sich geändert.`
		);
	}
	return out.slice(0, 3);
}

const retText = (step: TraceStep, lang: Lang) => {
	const v = step.retval;
	if (!v) return '`None`';
	if ('repr' in v) return `\`${v.repr}\``;
	const o = step.heap.find((x) => x.id === v.ref);
	return o ? `${article(o, false, lang)} ${noun(o, lang)}` : '…';
};

/** The sentences for a step: what just happened, then what comes next. */
export function describeStep(trace: Trace, index: number, lang: Lang): string[] {
	const step = trace.steps[index]!;
	const done = effects(trace, index, lang);
	const fn = step.frames.at(-1)?.name ?? '';
	const en = lang === 'en';
	switch (step.event) {
		case 'line':
			return [
				...done,
				index === 0
					? en
						? `The program starts. Line ${step.line} runs first.`
						: `Das Programm startet. Zuerst läuft Zeile ${step.line}.`
					: en
						? `Next: line ${step.line}.`
						: `Als Nächstes: Zeile ${step.line}.`
			];
		case 'return':
			return [
				...done,
				en
					? `\`${fn}()\` returns ${retText(step, lang)}; its frame goes away.`
					: `\`${fn}()\` gibt ${retText(step, lang)} zurück; ihr Frame verschwindet.`
			];
		case 'yield':
			return [
				...done,
				en
					? `\`${fn}\` hands out ${retText(step, lang)} and pauses.`
					: `\`${fn}\` liefert ${retText(step, lang)} und pausiert.`
			];
		case 'exception':
			return [
				...done,
				en
					? `Line ${step.line} raises \`${step.detail}\`.`
					: `Zeile ${step.line} löst \`${step.detail}\` aus.`
			];
		case 'end':
			return [...done, en ? 'The program has finished.' : 'Das Programm ist fertig.'];
		case 'error':
			return [
				...done,
				en
					? `The program stops with \`${step.detail}\`.`
					: `Das Programm bricht ab mit \`${step.detail}\`.`
			];
	}
}

/** A sentence split into text and code parts (code = the `backtick` spans). */
export function codeParts(sentence: string): { code: boolean; text: string }[] {
	return sentence
		.split('`')
		.map((text, i) => ({ code: i % 2 === 1, text }))
		.filter((p) => p.text);
}
