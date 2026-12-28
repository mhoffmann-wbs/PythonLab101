import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Handy containers: collections', de: 'Praktische Behälter: collections' },
	summary: {
		en: 'Count with Counter, group with defaultdict and name the fields of a record with namedtuple: three ready-made containers that replace small loops you have written by hand.',
		de: 'Zähle mit Counter, gruppiere mit defaultdict und benenne die Felder eines Datensatzes mit namedtuple: drei fertige Behälter, die kleine selbst geschriebene Schleifen ersetzen.'
	},
	docs: [
		'lib:collections',
		'collections.Counter',
		'collections.defaultdict',
		'collections.namedtuple',
		'types:dict',
		'AttributeError',
		'KeyError'
	],
	related: ['collections/dict-iteration', 'collections/tuples', 'stdlib/import-and-namespaces']
} satisfies ModuleMetaInput;
