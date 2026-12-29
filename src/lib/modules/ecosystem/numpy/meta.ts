import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'numpy: whole arrays at once', de: 'numpy: ganze Arrays auf einmal' },
	summary: {
		en: 'numpy calculates with a whole row of numbers in one step: convert temperatures without a loop, take the mean and pick the values you want with a condition.',
		de: 'numpy rechnet mit einer ganzen Reihe von Zahlen in einem Schritt: Temperaturen ohne Schleife umrechnen, den Mittelwert nehmen und die gewünschten Werte mit einer Bedingung herauspicken.'
	},
	docs: ['list', 'tutorial:list-comprehensions', 'sum', 'lib:statistics', 'installing'],
	related: ['lists/list-comprehensions', 'craft/packages-and-pip', 'stdlib/math']
} satisfies ModuleMetaInput;
