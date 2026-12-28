import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Import and namespaces', de: 'Import und Namensräume' },
	summary: {
		en: 'Use the modules that ship with Python: `import math`, `from math import sqrt` and `import math as m`, what each one puts in memory, and why `import *` is discouraged.',
		de: 'Nutze die Module, die mit Python kommen: `import math`, `from math import sqrt` und `import math as m`, was jedes davon im Speicher anlegt, und warum `import *` nicht empfohlen wird.'
	},
	docs: [
		'lib:math',
		'lib:index',
		'tutorial:modules',
		'tutorial:stdlib',
		'reference:import',
		'glossary:module',
		'glossary:namespace',
		'math.sqrt',
		'dir',
		'ModuleNotFoundError',
		'AttributeError'
	],
	related: ['stdlib/math', 'stdlib/random', 'stdlib/datetime', 'stdlib/collections-module']
} satisfies ModuleMetaInput;
