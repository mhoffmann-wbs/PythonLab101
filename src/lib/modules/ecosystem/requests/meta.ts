import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'requests: talking to the web', de: 'requests: mit dem Web sprechen' },
	summary: {
		en: 'requests asks a web service for data and hands you the answer: a status code and JSON you read like the dictionaries and lists you already know.',
		de: 'requests fragt einen Webdienst nach Daten und gibt dir die Antwort: einen Statuscode und JSON, das du wie die Dictionaries und Listen liest, die du schon kennst.'
	},
	docs: ['lib:json', 'json.loads', 'tutorial:json', 'lib:urllib.request', 'installing'],
	related: ['files-data/json', 'collections/nested-data', 'craft/packages-and-pip']
} satisfies ModuleMetaInput;
