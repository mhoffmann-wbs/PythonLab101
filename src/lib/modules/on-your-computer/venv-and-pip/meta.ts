import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Virtual environments and pip', de: 'Virtuelle Umgebungen und pip' },
	summary: {
		en: 'Give each project its own folder of installed packages with python -m venv, switch it on with activate, and share the exact list of packages in requirements.txt.',
		de: 'Gib jedem Projekt mit python -m venv seinen eigenen Ordner für installierte Pakete, schalte ihn mit activate ein und teile die genaue Paketliste in requirements.txt.'
	},
	docs: [
		'tutorial:venv',
		'lib:venv',
		'installing',
		'glossary:virtual-environment',
		'sys.prefix',
		'using:option-m'
	],
	related: ['craft/packages-and-pip', 'files-data/text-files', 'on-your-computer/jupyter']
} satisfies ModuleMetaInput;
