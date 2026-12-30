import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Structured data with JSON', de: 'Strukturierte Daten mit JSON' },
	summary: {
		en: 'Read JSON text into dicts and lists with json.loads, write Python data back as text with json.dumps (umlauts kept with ensure_ascii=False), keep settings in a file with json.load and json.dump, and catch invalid text.',
		de: 'Lies JSON-Text mit json.loads in Dicts und Listen, schreibe Python-Daten mit json.dumps zurück in Text (Umlaute bleiben mit ensure_ascii=False), halte Einstellungen mit json.load und json.dump in einer Datei und fange ungültigen Text ab.'
	},
	docs: [
		'lib:json',
		'json.loads',
		'json.dumps',
		'json.load',
		'json.dump',
		'json.JSONDecodeError',
		'tutorial:json',
		'tutorial:dictionaries',
		'open',
		'reference:with',
		'None',
		'ValueError'
	],
	related: ['collections/nested-data', 'files-data/csv', 'files-data/text-files']
} satisfies ModuleMetaInput;
