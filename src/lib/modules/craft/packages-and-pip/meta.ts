import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Packages and pip', de: 'Pakete und pip' },
	summary: {
		en: 'Group modules in a folder with an __init__.py to make a package, import from it with dotted names, and install other people’s packages from PyPI with pip.',
		de: 'Fasse Module in einem Ordner mit einer __init__.py zu einem Paket zusammen, importiere daraus mit Punkt-Namen und installiere Pakete anderer mit pip von PyPI.'
	},
	docs: ['tutorial:packages', 'reference:import', 'installing', 'tutorial:venv', 'glossary:module'],
	related: ['craft/own-modules', 'stdlib/import-and-namespaces']
} satisfies ModuleMetaInput;
