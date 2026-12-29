import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: {
		en: 'scikit-learn: learning from examples',
		de: 'scikit-learn: aus Beispielen lernen'
	},
	summary: {
		en: 'scikit-learn fits a model to examples with fit and predicts new values with predict: the same two methods for every model it offers.',
		de: 'scikit-learn passt ein Modell mit fit an Beispiele an und sagt mit predict neue Werte voraus: dieselben zwei Methoden für jedes Modell, das es anbietet.'
	},
	docs: ['list', 'round', 'glossary:method', 'glossary:object', 'installing'],
	related: ['ecosystem/numpy', 'objects/reading-library-objects', 'craft/packages-and-pip']
} satisfies ModuleMetaInput;
