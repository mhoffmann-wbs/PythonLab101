import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Dictionaries', de: 'Dictionaries' },
	summary: {
		en: 'Store values under keys, such as prices under item names: look them up, add, change and remove entries, see that a dictionary is one object that two names can share, and build one from two lists with zip().',
		de: 'Speichere Werte unter Schlüsseln, etwa Preise unter Artikelnamen: schlage sie nach, füge Einträge hinzu, ändere und entferne sie, sieh, dass ein Dictionary ein Objekt ist, das zwei Namen teilen können, und bau eines mit zip() aus zwei Listen.'
	},
	docs: [
		'dict',
		'zip',
		'types:dict',
		'tutorial:dictionaries',
		'KeyError',
		'TypeError',
		'glossary:dictionary',
		'glossary:hashable',
		'reference:membership',
		'tutorial:del'
	],
	related: [
		'collections/dict-iteration',
		'collections/nested-data',
		'collections/sets',
		'lists/list-mutation'
	]
} satisfies ModuleMetaInput;
