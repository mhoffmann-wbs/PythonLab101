// Turns a Python error into a short explanation in plain words (ported from PCAP_prep, with German
// strings). Message patterns come first; the exception type is the fallback. The messages the
// patterns match are pinned against CPython in explain.test.ts.
import type { Lang } from '#lib/i18n/langs.ts';
import type { PyError } from './protocol.ts';

export interface Explanation {
	/** Stable key, used by tests. */
	key: string;
	title: string;
	text: string;
}

/** Error type the client reports when it stops a program that runs too long. */
export const TIMEOUT_TYPE = 'Timeout';

type Text = (m: RegExpMatchArray) => string;

interface Rule {
	key: string;
	type: string | string[];
	match?: RegExp;
	/** A further condition on the match and the error. */
	when?: (m: RegExpMatchArray, error: PyError) => boolean;
	en: [title: string, text: Text];
	de: [title: string, text: Text];
}

const RULES: Rule[] = [
	// SyntaxError and IndentationError
	{
		key: 'missing-colon',
		type: 'SyntaxError',
		match: /expected ':'/,
		en: [
			'Missing colon',
			() =>
				'Lines that start a block (if, elif, else, for, while, def, class, try, except, with) must end with a colon (:).'
		],
		de: [
			'Doppelpunkt fehlt',
			() =>
				'Zeilen, die einen Block beginnen (if, elif, else, for, while, def, class, try, except, with), enden mit einem Doppelpunkt (:).'
		]
	},
	{
		key: 'unclosed-bracket',
		type: 'SyntaxError',
		match: /'([([{])' was never closed/,
		en: [
			'Bracket never closed',
			(m) =>
				`A "${m[1]}" is opened but never closed. Count the opening and closing brackets on that line and the lines around it.`
		],
		de: [
			'Klammer nicht geschlossen',
			(m) =>
				`Ein „${m[1]}“ wird geöffnet, aber nie geschlossen. Zähle die öffnenden und schließenden Klammern in dieser Zeile und in den Zeilen darum herum.`
		]
	},
	{
		key: 'unterminated-string',
		type: 'SyntaxError',
		match: /unterminated (triple-quoted )?string literal/,
		en: [
			'String not closed',
			() =>
				'A string starts with a quote but never ends. Close it with the same kind of quote it started with.'
		],
		de: [
			'String nicht geschlossen',
			() =>
				'Ein String beginnt mit einem Anführungszeichen, endet aber nie. Schließe ihn mit derselben Art von Anführungszeichen, mit der er beginnt.'
		]
	},
	{
		key: 'cannot-assign',
		type: 'SyntaxError',
		match: /cannot assign to/,
		en: [
			'Cannot assign to this',
			() =>
				'Only a variable name (or an item or slice) can be on the left of =. Check that the name is on the left and the value on the right, and use == to compare.'
		],
		de: [
			'Hierhin kann nichts zugewiesen werden',
			() =>
				'Links von = darf nur ein Variablenname stehen (oder ein Element oder Slice). Prüfe, ob der Name links und der Wert rechts steht, und vergleiche mit ==.'
		]
	},
	{
		key: 'assign-vs-compare',
		type: 'SyntaxError',
		match: /Maybe you meant '==' /,
		en: [
			'= used where == was meant',
			() =>
				'A single = assigns a value. To compare two values, for example in an if condition, use ==.'
		],
		de: [
			'= statt == geschrieben',
			() =>
				'Ein einzelnes = weist einen Wert zu. Um zwei Werte zu vergleichen, etwa in einer if-Bedingung, schreibst du ==.'
		]
	},
	{
		key: 'invalid-syntax',
		type: 'SyntaxError',
		en: [
			'Invalid syntax',
			() =>
				'Python could not read this line. Look for a missing operator or comma, a misspelled keyword, or a keyword used as a variable name. The mistake is often just before the marked spot.'
		],
		de: [
			'Ungültige Syntax',
			() =>
				'Python konnte diese Zeile nicht lesen. Suche nach einem fehlenden Operator oder Komma, einem falsch geschriebenen Schlüsselwort oder einem Schlüsselwort als Variablenname. Der Fehler steht oft kurz vor der markierten Stelle.'
		]
	},
	{
		key: 'expected-indent',
		type: 'IndentationError',
		match: /expected an indented block/,
		en: [
			'Block is not indented',
			() =>
				'After a line ending with a colon, the next lines must be indented (4 spaces is the convention). Use pass for a block that should do nothing.'
		],
		de: [
			'Block nicht eingerückt',
			() =>
				'Nach einer Zeile, die mit einem Doppelpunkt endet, müssen die nächsten Zeilen eingerückt sein (üblich sind 4 Leerzeichen). Für einen Block, der nichts tun soll, schreibst du pass.'
		]
	},
	{
		key: 'unexpected-indent',
		type: 'IndentationError',
		match: /unexpected indent/,
		en: [
			'Unexpected indent',
			() =>
				'This line is indented, but it does not belong to a block. Line it up with the code around it.'
		],
		de: [
			'Unerwartete Einrückung',
			() =>
				'Diese Zeile ist eingerückt, gehört aber zu keinem Block. Richte sie am Code um sie herum aus.'
		]
	},
	{
		key: 'unindent-mismatch',
		type: ['IndentationError', 'TabError'],
		en: [
			'Inconsistent indentation',
			() =>
				'The indentation does not line up with any outer block. Use the same number of spaces for every line in a block, and do not mix tabs and spaces.'
		],
		de: [
			'Uneinheitliche Einrückung',
			() =>
				'Die Einrückung passt zu keinem äußeren Block. Rücke alle Zeilen eines Blocks gleich weit ein und mische keine Tabs mit Leerzeichen.'
		]
	},
	// TypeError
	{
		key: 'concat-str',
		type: 'TypeError',
		match: /can only concatenate str \(not "(\w+)"\) to str/,
		en: [
			'Joining text and a number',
			(m) =>
				`+ can join two strings, but here a string meets a value of type ${m[1]}. Convert it with str(), or use an f-string.`
		],
		de: [
			'Text und Zahl verbunden',
			(m) =>
				`+ kann zwei Strings verbinden, aber hier trifft ein String auf einen Wert vom Typ ${m[1]}. Wandle ihn mit str() um oder nimm einen f-String.`
		]
	},
	{
		key: 'unsupported-operand',
		type: 'TypeError',
		match: /unsupported operand type\(s\) for (.+): '(\w+)' and '(\w+)'/,
		en: [
			'Operator does not fit these types',
			(m) =>
				`${m[1]} cannot combine a ${m[2]} with a ${m[3]}. Values from input() are strings: convert them with int() or float() first.`
		],
		de: [
			'Operator passt nicht zu diesen Typen',
			(m) =>
				`${m[1]} kann ${m[2]} und ${m[3]} nicht verbinden. Werte aus input() sind Strings: Wandle sie zuerst mit int() oder float() um.`
		]
	},
	{
		key: 'missing-self',
		type: 'TypeError',
		match: /^\w+\.(\w+)\(\) takes 0 positional arguments but 1 was given/,
		en: [
			'Method without self',
			(m) =>
				`${m[1]}() was called on an object, so Python passed the object as the first argument, but the method has no parameter for it. Add self as its first parameter.`
		],
		de: [
			'Methode ohne self',
			(m) =>
				`${m[1]}() wurde auf einem Objekt aufgerufen, also hat Python das Objekt als erstes Argument übergeben, aber die Methode hat keinen Parameter dafür. Gib ihr self als ersten Parameter.`
		]
	},
	{
		key: 'missing-argument',
		type: 'TypeError',
		match: /missing (\d+) required positional argument/,
		en: [
			'Missing argument',
			() =>
				'The function was called with fewer arguments than it has parameters without default values.'
		],
		de: [
			'Argument fehlt',
			() =>
				'Die Funktion wurde mit weniger Argumenten aufgerufen, als sie Parameter ohne Standardwert hat.'
		]
	},
	{
		key: 'too-many-arguments',
		type: 'TypeError',
		match: /takes (\d+) positional arguments? but (\d+) (were|was) given/,
		en: [
			'Too many arguments',
			(m) => `The function accepts ${m[1]} positional argument(s), but the call passed ${m[2]}.`
		],
		de: [
			'Zu viele Argumente',
			(m) => `Die Funktion nimmt ${m[1]} Positionsargument(e) an, aber der Aufruf übergibt ${m[2]}.`
		]
	},
	{
		key: 'not-callable',
		type: 'TypeError',
		match: /'(\w+)' object is not callable/,
		en: [
			'Calling something that is not a function',
			(m) =>
				`Parentheses after a name call it, but this value is a ${m[1]}. A variable may have the same name as a function (for example list = [1, 2]).`
		],
		de: [
			'Aufruf von etwas, das keine Funktion ist',
			(m) =>
				`Klammern nach einem Namen rufen ihn auf, aber dieser Wert ist vom Typ ${m[1]}. Vielleicht heißt eine Variable wie eine Funktion (zum Beispiel list = [1, 2]).`
		]
	},
	{
		key: 'item-assignment',
		type: 'TypeError',
		match: /'(str|tuple)' object does not support item assignment/,
		en: [
			'This value cannot be changed in place',
			(m) => `A ${m[1]} is immutable: its items cannot be replaced. Build a new ${m[1]} instead.`
		],
		de: [
			'Dieser Wert lässt sich nicht verändern',
			(m) =>
				`Ein ${m[1]} ist unveränderlich: Seine Elemente lassen sich nicht ersetzen. Baue stattdessen einen neuen ${m[1]}.`
		]
	},
	{
		key: 'none-subscript',
		type: 'TypeError',
		match: /'NoneType' object is not subscriptable/,
		en: [
			'Indexing None',
			() =>
				'The value is None, often because a function has no return statement or a method such as sort() changes a list and returns None.'
		],
		de: [
			'Index auf None',
			() =>
				'Der Wert ist None, oft weil eine Funktion kein return hat oder eine Methode wie sort() die Liste verändert und None zurückgibt.'
		]
	},
	{
		key: 'not-supported-between',
		type: 'TypeError',
		match: /'([<>]=?)' not supported between instances of '(\w+)' and '(\w+)'/,
		en: [
			'Comparing values of different types',
			(m) => `${m[1]} cannot compare a ${m[2]} with a ${m[3]}. Convert one of them first.`
		],
		de: [
			'Vergleich verschiedener Typen',
			(m) => `${m[1]} kann ${m[2]} und ${m[3]} nicht vergleichen. Wandle zuerst einen der Werte um.`
		]
	},
	// ValueError
	{
		key: 'invalid-literal',
		type: 'ValueError',
		match: /invalid literal for int\(\) with base 10: (.+)/,
		en: [
			'Text is not a whole number',
			(m) =>
				`int() cannot turn ${m[1]} into a whole number. Check the input, and use float() for numbers with a decimal point.`
		],
		de: [
			'Text ist keine ganze Zahl',
			(m) =>
				`int() kann ${m[1]} nicht in eine ganze Zahl umwandeln. Prüfe die Eingabe und nimm float() für Zahlen mit Dezimalpunkt.`
		]
	},
	{
		key: 'float-conversion',
		type: 'ValueError',
		match: /could not convert string to float/,
		en: [
			'Text is not a number',
			() => 'float() can only convert text that looks like a number, such as "3.5".'
		],
		de: [
			'Text ist keine Zahl',
			() =>
				'float() wandelt nur Text um, der wie eine Zahl aussieht, etwa "3.5" (mit Punkt, nicht mit Komma).'
		]
	},
	{
		key: 'unpack',
		type: 'ValueError',
		match: /(not enough|too many) values to unpack/,
		en: [
			'Wrong number of values to unpack',
			() => 'The number of names on the left of = must match the number of values on the right.'
		],
		de: [
			'Falsche Anzahl Werte zum Entpacken',
			() => 'Links von = müssen so viele Namen stehen, wie rechts Werte kommen.'
		]
	},
	{
		key: 'not-in-list',
		type: 'ValueError',
		match: /not in list/,
		en: [
			'Value not in the list',
			() => 'index() and remove() fail when the value is not in the list. Test with in first.'
		],
		de: [
			'Wert nicht in der Liste',
			() =>
				'index() und remove() schlagen fehl, wenn der Wert nicht in der Liste ist. Prüfe zuerst mit in.'
		]
	},
	// Other common types
	{
		key: 'name-not-defined',
		type: 'NameError',
		match: /name '(\w+)' is not defined/,
		en: [
			'Unknown name',
			(m) =>
				`Python does not know the name ${m[1]}. Check the spelling and capitals, assign it before this line, and put quotes around it if you meant text.`
		],
		de: [
			'Unbekannter Name',
			(m) =>
				`Python kennt den Namen ${m[1]} nicht. Prüfe Schreibweise und Groß-/Kleinschreibung, weise ihn vor dieser Zeile zu, und setze ihn in Anführungszeichen, wenn du Text gemeint hast.`
		]
	},
	{
		key: 'unbound-local',
		type: 'UnboundLocalError',
		en: [
			'Local variable used before it has a value',
			() =>
				'The function assigns to this name, so Python treats it as local in the whole function, and it is read before that assignment. Use the global keyword if you meant the global variable.'
		],
		de: [
			'Lokale Variable ohne Wert benutzt',
			() =>
				'Die Funktion weist diesem Namen etwas zu, also gilt er in der ganzen Funktion als lokal, und er wird vor dieser Zuweisung gelesen. Schreibe global, wenn du die globale Variable gemeint hast.'
		]
	},
	{
		key: 'index-out-of-range',
		type: 'IndexError',
		match: /(\w+) index out of range/,
		en: [
			'Index out of range',
			(m) =>
				`The ${m[1]} has no item at that index. Indexes start at 0, so the last one is len(...) - 1.`
		],
		de: [
			'Index außerhalb des Bereichs',
			(m) =>
				`Dieser Wert vom Typ ${m[1]} hat an diesem Index kein Element. Indizes beginnen bei 0, der letzte ist also len(...) - 1.`
		]
	},
	{
		key: 'key-missing',
		type: 'KeyError',
		en: [
			'Key not in the dictionary',
			() =>
				'The dictionary has no such key. Test with in first, or use get(), which returns None for a missing key.'
		],
		de: [
			'Schlüssel nicht im Dictionary',
			() =>
				'Das Dictionary hat keinen solchen Schlüssel. Prüfe zuerst mit in oder nimm get(), das für einen fehlenden Schlüssel None zurückgibt.'
		]
	},
	{
		key: 'zero-division',
		type: 'ZeroDivisionError',
		en: ['Division by zero', () => '/, // and % cannot divide by zero. Check the divisor first.'],
		de: [
			'Division durch null',
			() => '/, // und % können nicht durch null teilen. Prüfe den Teiler vorher.'
		]
	},
	{
		key: 'none-attribute',
		type: 'AttributeError',
		match: /'NoneType' object has no attribute '(\w+)'/,
		en: [
			'Method called on None',
			() =>
				'The value is None, often because a function has no return statement or a method such as sort() returns None.'
		],
		de: [
			'Methode auf None aufgerufen',
			() =>
				'Der Wert ist None, oft weil eine Funktion kein return hat oder eine Methode wie sort() None zurückgibt.'
		]
	},
	{
		key: 'module-attribute',
		type: 'AttributeError',
		match: /^module '([\w.]+)' has no attribute '(\w+)'/,
		en: [
			'Name not in the module',
			(m) =>
				`The module ${m[1]} has no name ${m[2]}. Check the spelling, or list what it offers with dir(${m[1]}).`
		],
		de: [
			'Name nicht im Modul',
			(m) =>
				`Das Modul ${m[1]} hat keinen Namen ${m[2]}. Prüfe die Schreibweise oder liste mit dir(${m[1]}) auf, was es anbietet.`
		]
	},
	{
		key: 'no-attribute',
		type: 'AttributeError',
		match: /'(\w+)' object has no attribute '(\w+)'/,
		en: [
			'No such method or attribute',
			(m) =>
				`A ${m[1]} has no ${m[2]}. Check the spelling, and check which type the value really has.`
		],
		de: [
			'Keine solche Methode oder kein solches Attribut',
			(m) =>
				`Ein Wert vom Typ ${m[1]} hat kein ${m[2]}. Prüfe die Schreibweise und welchen Typ der Wert wirklich hat.`
		]
	},
	{
		key: 'module-not-found',
		type: 'ModuleNotFoundError',
		match: /No module named '([\w.]+)'/,
		en: [
			'Module not found',
			(m) =>
				`Python found no module ${m[1]}. Check the spelling, and that the file (or package folder) is next to your program.`
		],
		de: [
			'Modul nicht gefunden',
			(m) =>
				`Python hat kein Modul ${m[1]} gefunden. Prüfe die Schreibweise und ob die Datei (oder der Paketordner) neben deinem Programm liegt.`
		]
	},
	{
		key: 'circular-import',
		type: 'ImportError',
		// Python 3.14 says "partially initialized module" only when the module isn't next to the
		// program; otherwise the module that couldn't give the name appears in the traceback.
		match: /cannot import name '\w+' from (partially initialized module )?'([\w.]+)'/,
		when: (m, error) =>
			m[1] !== undefined || error.traceback.includes(`File "${m[2]!.replace(/\./g, '/')}.py"`),
		en: [
			'Circular import',
			() =>
				'Two modules import each other, and one of them asked for a name the other had not defined yet. Move the shared code into a third module, or import the module instead of the name.'
		],
		de: [
			'Zirkulärer Import',
			() =>
				'Zwei Module importieren sich gegenseitig, und eines hat nach einem Namen gefragt, den das andere noch nicht definiert hatte. Verschiebe den gemeinsamen Code in ein drittes Modul oder importiere das Modul statt des Namens.'
		]
	},
	{
		key: 'cannot-import-name',
		type: 'ImportError',
		match: /cannot import name '(\w+)' from '([\w.]+)'/,
		en: [
			'Name not in the module',
			(m) =>
				`The module ${m[2]} was found, but it defines no name ${m[1]}. Check the spelling and what the module really defines.`
		],
		de: [
			'Name nicht im Modul',
			(m) =>
				`Das Modul ${m[2]} wurde gefunden, definiert aber keinen Namen ${m[1]}. Prüfe die Schreibweise und was das Modul wirklich definiert.`
		]
	},
	{
		key: 'file-not-found',
		type: 'FileNotFoundError',
		en: [
			'File not found',
			() =>
				'There is no file with that name. Check the spelling, or open it with mode "w" or "a" to create it.'
		],
		de: [
			'Datei nicht gefunden',
			() =>
				'Es gibt keine Datei mit diesem Namen. Prüfe die Schreibweise oder öffne sie mit dem Modus "w" oder "a", um sie anzulegen.'
		]
	},
	{
		key: 'file-exists',
		type: 'FileExistsError',
		en: [
			'File already exists',
			() =>
				'Mode "x" creates a new file and refuses to overwrite one. Use "w" to overwrite it, or pick another name.'
		],
		de: [
			'Datei existiert schon',
			() =>
				'Der Modus "x" legt eine neue Datei an und überschreibt keine vorhandene. Nimm "w" zum Überschreiben oder wähle einen anderen Namen.'
		]
	},
	{
		key: 'unicode-encode',
		type: 'UnicodeEncodeError',
		en: [
			'Character not in this encoding',
			() =>
				'The text has a character this encoding cannot store (ASCII only has 128 characters). Encode with "utf-8" instead.'
		],
		de: [
			'Zeichen nicht in dieser Kodierung',
			() =>
				'Der Text enthält ein Zeichen, das diese Kodierung nicht speichern kann (ASCII hat nur 128 Zeichen). Kodiere stattdessen mit "utf-8".'
		]
	},
	{
		key: 'assertion',
		type: 'AssertionError',
		en: [
			'Assertion failed',
			() =>
				'An assert statement found its condition false. In a test, the actual result differs from the expected one; compare both values.'
		],
		de: [
			'Assertion fehlgeschlagen',
			() =>
				'Eine assert-Anweisung fand ihre Bedingung falsch. In einem Test weicht das tatsächliche Ergebnis vom erwarteten ab; vergleiche beide Werte.'
		]
	},
	{
		key: 'eof',
		type: 'EOFError',
		en: [
			'No more input',
			() =>
				'input() was called, but there was no line left to read: the input was ended, or the input box has fewer lines than the program has input() calls.'
		],
		de: [
			'Keine Eingabe mehr',
			() =>
				'input() wurde aufgerufen, aber es gab keine Zeile mehr zu lesen: Die Eingabe wurde beendet, oder das Eingabefeld hat weniger Zeilen, als das Programm input()-Aufrufe hat.'
		]
	},
	{
		key: 'recursion',
		type: 'RecursionError',
		en: [
			'Function calls itself without end',
			() =>
				'A function kept calling itself until Python stopped it. Make sure it has a base case that returns without calling itself.'
		],
		de: [
			'Funktion ruft sich endlos selbst auf',
			() =>
				'Eine Funktion hat sich immer wieder selbst aufgerufen, bis Python sie gestoppt hat. Sorge für einen Basisfall, der zurückkehrt, ohne sich selbst aufzurufen.'
		]
	},
	{
		key: 'timeout',
		type: TIMEOUT_TYPE,
		en: [
			'Program stopped: it ran too long',
			() =>
				'This is often an endless loop: check that the loop condition can become false, for example that a while loop changes its variable.'
		],
		de: [
			'Programm gestoppt: Es lief zu lange',
			() =>
				'Oft ist das eine Endlosschleife: Prüfe, ob die Schleifenbedingung falsch werden kann, etwa ob eine while-Schleife ihre Variable verändert.'
		]
	}
];

const GENERIC = {
	en: 'Read the last line of the error first: it names the problem. The line number shows where Python noticed it.',
	de: 'Lies zuerst die letzte Zeile der Fehlermeldung: Sie nennt das Problem. Die Zeilennummer zeigt, wo Python es bemerkt hat.'
} satisfies Record<Lang, string>;

export function explainError(error: PyError, lang: Lang): Explanation {
	for (const rule of RULES) {
		const types = Array.isArray(rule.type) ? rule.type : [rule.type];
		if (!types.includes(error.type)) continue;
		const m = rule.match
			? error.message.match(rule.match)
			: ([error.message] as unknown as RegExpMatchArray);
		if (m && (rule.when?.(m, error) ?? true)) {
			const [title, text] = rule[lang];
			return { key: rule.key, title, text: text(m) };
		}
	}
	return { key: 'generic', title: error.type, text: GENERIC[lang] };
}
