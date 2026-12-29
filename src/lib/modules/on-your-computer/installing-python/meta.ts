import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Installing Python', de: 'Python installieren' },
	summary: {
		en: 'Install Python from python.org on Windows, macOS or Linux, open a terminal, and check with a version command that your computer finds it.',
		de: 'Installiere Python von python.org unter Windows, macOS oder Linux, öffne ein Terminal und prüfe mit einem Versionsbefehl, dass dein Computer es findet.'
	},
	docs: ['using', 'using:windows', 'using:mac', 'using:unix', 'lib:sys', 'sys.version'],
	related: ['start/interpreter-and-repl', 'on-your-computer/scripts-and-repl']
} satisfies ModuleMetaInput;
