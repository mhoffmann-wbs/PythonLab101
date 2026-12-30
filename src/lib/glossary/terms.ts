// The glossary (route `[lang=lang]/glossary/`), copied from StatLab101 via PandasLab101.
// Every term names the modules that explain it and, where there is one, the Python docs page.
// Add the terms a module introduces when you build it; pin the definitions' claims in terms.test.ts.
import type { DocRef } from '#lib/docs/python.ts';
import type { Localized } from '#lib/i18n/langs.ts';
import { getModule } from '#lib/modules/registry.ts';

export interface GlossaryTerm {
	/** Stable kebab-case id; used as the anchor (`/glossary/#variable`). */
	id: string;
	term: Localized;
	definition: Localized;
	/** Modules that explain the term, as 'chapter/slug' (1–3). */
	modules: string[];
	/** The Python documentation of the term (built by `docs/python.ts`). */
	docs?: DocRef[];
	/** Ids of related terms. */
	see?: string[];
}

export const terms: GlossaryTerm[] = [
	{
		id: 'function-call',
		term: { en: 'function call', de: 'Funktionsaufruf' },
		definition: {
			en: 'A name followed by parentheses, such as print("hi"): it runs the function with the values in the parentheses (the arguments).',
			de: 'Ein Name mit runden Klammern dahinter, etwa print("hi"): Er führt die Funktion mit den Werten in den Klammern aus (den Argumenten).'
		},
		modules: ['start/first-script', 'functions/why-functions'],
		docs: ['print', 'reference:calls']
	},
	{
		id: 'string',
		term: { en: 'string (str)', de: 'String (str)' },
		definition: {
			en: 'A piece of text: characters between quotes, "like this" or \'like this\'. The quotes are not part of the text.',
			de: 'Ein Stück Text: Zeichen zwischen Anführungszeichen, "so" oder \'so\'. Die Anführungszeichen gehören nicht zum Text.'
		},
		modules: ['start/first-script', 'values/literals-and-types'],
		docs: ['tutorial:strings', 'reference:string-literals']
	},
	{
		id: 'comment',
		term: { en: 'comment', de: 'Kommentar' },
		definition: {
			en: 'Text after a # sign up to the end of the line. Python ignores it; it is a note for the people who read the code.',
			de: 'Text nach einem #-Zeichen bis zum Zeilenende. Python ignoriert ihn; er ist eine Notiz für die Menschen, die den Code lesen.'
		},
		modules: ['start/first-script'],
		docs: ['reference:comments']
	},
	{
		id: 'variable',
		term: { en: 'variable', de: 'Variable' },
		definition: {
			en: 'A name that points to a value in memory, such as price after price = 3. It keeps that value until the name is assigned again.',
			de: 'Ein Name, der auf einen Wert im Speicher zeigt, etwa price nach price = 3. Er behält diesen Wert, bis dem Namen neu zugewiesen wird.'
		},
		modules: ['values/variables-and-names'],
		docs: ['reference:naming'],
		see: ['assignment', 'object']
	},
	{
		id: 'assignment',
		term: { en: 'assignment', de: 'Zuweisung' },
		definition: {
			en: 'name = value: Python works out the value on the right, then lets the name on the left point to it. Assigning again moves the name to the new value; other names keep theirs.',
			de: 'name = wert: Python rechnet den Wert rechts aus und lässt dann den Namen links auf ihn zeigen. Eine neue Zuweisung setzt den Namen auf den neuen Wert um; andere Namen behalten ihren.'
		},
		modules: ['values/variables-and-names'],
		docs: ['reference:assignment'],
		see: ['variable']
	},
	{
		id: 'object',
		term: { en: 'object', de: 'Objekt' },
		definition: {
			en: 'A value in memory. Every value in Python is an object with a type; names point to objects, and two names can point to the same one.',
			de: 'Ein Wert im Speicher. Jeder Wert in Python ist ein Objekt mit einem Typ; Namen zeigen auf Objekte, und zwei Namen können auf dasselbe zeigen.'
		},
		modules: ['values/variables-and-names', 'objects/objects-and-methods'],
		docs: ['reference:objects', 'glossary:object'],
		see: ['variable', 'type']
	},
	{
		id: 'type',
		term: { en: 'type', de: 'Typ' },
		definition: {
			en: 'The kind of a value, which decides what you can do with it: str for text, int for whole numbers, float for numbers with a decimal point. type(value) tells you.',
			de: 'Die Art eines Werts; sie bestimmt, was du damit tun kannst: str für Text, int für ganze Zahlen, float für Zahlen mit Dezimalpunkt. type(wert) verrät sie.'
		},
		modules: ['values/input-and-conversion'],
		docs: ['type', 'types:numeric'],
		see: ['string', 'type-conversion']
	},
	{
		id: 'type-conversion',
		term: { en: 'type conversion', de: 'Typumwandlung' },
		definition: {
			en: 'Making a value of another type from a value: int("36") gives the number 36, float("3.5") gives 3.5, str(42) gives the text "42".',
			de: 'Aus einem Wert einen Wert eines anderen Typs machen: int("36") ergibt die Zahl 36, float("3.5") ergibt 3.5, str(42) ergibt den Text "42".'
		},
		modules: ['values/input-and-conversion'],
		docs: ['int', 'float', 'str'],
		see: ['type', 'input']
	},
	{
		id: 'input',
		term: { en: 'input()', de: 'input()' },
		definition: {
			en: 'Shows a prompt, waits for a typed line and returns it, always as a string, even if it holds only digits.',
			de: 'Zeigt einen Prompt an, wartet auf eine getippte Zeile und gibt sie zurück, immer als String, auch wenn sie nur Ziffern enthält.'
		},
		modules: ['values/input-and-conversion'],
		docs: ['input'],
		see: ['type-conversion']
	},
	{
		id: 'program',
		term: { en: 'program', de: 'Programm' },
		definition: {
			en: 'A list of precise instructions that a computer carries out in order.',
			de: 'Eine Liste präziser Anweisungen, die ein Computer der Reihe nach ausführt.'
		},
		modules: ['start/what-is-a-program'],
		docs: ['tutorial:appetite'],
		see: ['source-code']
	},
	{
		id: 'source-code',
		term: { en: 'source code', de: 'Quellcode' },
		definition: {
			en: 'The text of a program, written in a programming language such as Python.',
			de: 'Der Text eines Programms, geschrieben in einer Programmiersprache wie Python.'
		},
		modules: ['start/what-is-a-program'],
		see: ['program']
	},
	{
		id: 'interpreter',
		term: { en: 'interpreter', de: 'Interpreter' },
		definition: {
			en: 'The program that reads Python code and carries it out, line by line.',
			de: 'Das Programm, das Python-Code liest und Zeile für Zeile ausführt.'
		},
		modules: ['start/interpreter-and-repl'],
		docs: ['glossary:interpreted', 'tutorial:interpreter'],
		see: ['script', 'repl']
	},
	{
		id: 'script',
		term: { en: 'script', de: 'Skript' },
		definition: {
			en: 'A file of Python code that runs from top to bottom. In a script only print() shows something; a value on its own line shows nothing.',
			de: 'Eine Datei mit Python-Code, die von oben nach unten läuft. In einem Skript zeigt nur print() etwas an; ein Wert allein in einer Zeile zeigt nichts.'
		},
		modules: [
			'start/interpreter-and-repl',
			'start/first-script',
			'on-your-computer/scripts-and-repl'
		],
		docs: ['tutorial:interpreter'],
		see: ['repl', 'terminal']
	},
	{
		id: 'repl',
		term: { en: 'REPL (interactive mode)', de: 'REPL (interaktiver Modus)' },
		definition: {
			en: 'Python with the >>> prompt: it reads a line, runs it, prints the value of an expression typed on its own, and waits for the next line.',
			de: 'Python mit der Eingabeaufforderung >>>: Es liest eine Zeile, führt sie aus, zeigt den Wert eines allein getippten Ausdrucks und wartet auf die nächste Zeile.'
		},
		modules: ['start/interpreter-and-repl', 'on-your-computer/scripts-and-repl'],
		docs: ['glossary:repl', 'tutorial:interactive'],
		see: ['script']
	},
	{
		id: 'algorithm',
		term: { en: 'algorithm', de: 'Algorithmus' },
		definition: {
			en: 'A finite, unambiguous, ordered list of steps that solves a problem, like a recipe.',
			de: 'Eine endliche, eindeutige, geordnete Folge von Schritten, die ein Problem löst, wie ein Rezept.'
		},
		modules: ['start/algorithm-recipe'],
		see: ['decomposition']
	},
	{
		id: 'decomposition',
		term: { en: 'decomposition', de: 'Zerlegung' },
		definition: {
			en: 'Cutting a big problem into small steps that are each easy to solve.',
			de: 'Ein großes Problem in kleine Schritte zerlegen, die jeweils leicht zu lösen sind.'
		},
		modules: ['start/algorithm-recipe', 'functions/why-functions'],
		see: ['algorithm']
	},
	{
		id: 'traceback',
		term: { en: 'traceback', de: 'Traceback' },
		definition: {
			en: "Python's report of an error: where it happened, and on the last line the type of the error and its message.",
			de: 'Pythons Bericht über einen Fehler: wo er passiert ist und in der letzten Zeile die Art des Fehlers und seine Meldung.'
		},
		modules: ['start/reading-error-messages'],
		docs: ['tutorial:errors', 'exceptions'],
		see: ['syntax-error', 'runtime-error']
	},
	{
		id: 'syntax-error',
		term: { en: 'syntax error', de: 'Syntaxfehler' },
		definition: {
			en: 'Code that is not valid Python. Python finds it before anything runs, so nothing is printed.',
			de: 'Code, der kein gültiges Python ist. Python findet ihn, bevor etwas läuft, also wird nichts ausgegeben.'
		},
		modules: ['start/reading-error-messages', 'decisions/if-else'],
		docs: ['tutorial:syntax-errors'],
		see: ['traceback', 'runtime-error']
	},
	{
		id: 'runtime-error',
		term: { en: 'runtime error (exception)', de: 'Laufzeitfehler (Exception)' },
		definition: {
			en: 'An error while the program runs, such as NameError or ZeroDivisionError. The lines before it have already run and printed.',
			de: 'Ein Fehler, während das Programm läuft, etwa NameError oder ZeroDivisionError. Die Zeilen davor sind schon gelaufen und haben ausgegeben.'
		},
		modules: ['start/reading-error-messages', 'errors/exceptions-intro'],
		docs: ['tutorial:exceptions', 'exceptions'],
		see: ['traceback', 'syntax-error']
	},
	{
		id: 'literal',
		term: { en: 'literal', de: 'Literal' },
		definition: {
			en: 'A value written directly in the code, such as 42, 3.5, "tea" or True.',
			de: 'Ein Wert, der direkt im Code steht, etwa 42, 3.5, "tea" oder True.'
		},
		modules: ['values/literals-and-types'],
		docs: ['reference:literals'],
		see: ['type']
	},
	{
		id: 'escape-sequence',
		term: { en: 'escape sequence', de: 'Escape-Sequenz' },
		definition: {
			en: 'A backslash and a character that stand for something hard to type inside a string: \\n is a line break, \\" a double quote.',
			de: 'Ein Backslash und ein Zeichen, die in einem String für etwas schwer Tippbares stehen: \\n ist ein Zeilenumbruch, \\" ein doppeltes Anführungszeichen.'
		},
		modules: ['values/literals-and-types'],
		docs: ['reference:string-literals'],
		see: ['string']
	},
	{
		id: 'none',
		term: { en: 'None', de: 'None' },
		definition: {
			en: 'The value that means "no value here". A function without return gives None.',
			de: 'Der Wert, der „hier ist kein Wert“ bedeutet. Eine Funktion ohne return gibt None zurück.'
		},
		modules: ['values/literals-and-types', 'functions/def-and-return'],
		docs: ['None'],
		see: ['return-value']
	},
	{
		id: 'identity',
		term: { en: 'is (identity)', de: 'is (Identität)' },
		definition: {
			en: 'a is b asks whether two names point to the same object; a == b asks whether the values are equal. Two equal values can be two objects. Use is for None (x is None), == for everything else.',
			de: 'a is b fragt, ob zwei Namen auf dasselbe Objekt zeigen; a == b fragt, ob die Werte gleich sind. Zwei gleiche Werte können zwei Objekte sein. Nimm is für None (x is None), == für alles andere.'
		},
		modules: ['decisions/booleans-comparisons', 'lists/list-mutation'],
		docs: ['reference:is'],
		see: ['none', 'object', 'alias']
	},
	{
		id: 'expression',
		term: { en: 'expression', de: 'Ausdruck' },
		definition: {
			en: 'Code that works out to a value, such as 7 * 6 or price > 10.',
			de: 'Code, der sich zu einem Wert ausrechnen lässt, etwa 7 * 6 oder price > 10.'
		},
		modules: ['values/operators-and-expressions'],
		docs: ['reference:arithmetic'],
		see: ['operator']
	},
	{
		id: 'operator',
		term: { en: 'operator', de: 'Operator' },
		definition: {
			en: 'A symbol that combines values into a new value: + - * / // % ** for numbers, == < for comparisons, and/or/not for truth values.',
			de: 'Ein Zeichen, das Werte zu einem neuen Wert verbindet: + - * / // % ** für Zahlen, == < für Vergleiche, and/or/not für Wahrheitswerte.'
		},
		modules: ['values/operators-and-expressions'],
		docs: ['reference:arithmetic', 'types:numeric'],
		see: ['expression', 'precedence']
	},
	{
		id: 'precedence',
		term: { en: 'precedence', de: 'Vorrang' },
		definition: {
			en: 'Which operator is worked out first: ** before * and /, before + and -. Parentheses come first of all.',
			de: 'Welcher Operator zuerst ausgerechnet wird: ** vor * und /, vor + und -. Klammern gehen allem vor.'
		},
		modules: ['values/operators-and-expressions', 'decisions/nested-and-compound'],
		docs: ['reference:precedence'],
		see: ['operator']
	},
	{
		id: 'floor-division',
		term: { en: 'floor division and remainder', de: 'Ganzzahldivision und Rest' },
		definition: {
			en: '// divides and rounds down to a whole number, % gives the remainder: 17 // 5 is 3, 17 % 5 is 2.',
			de: '// teilt und rundet auf eine ganze Zahl ab, % gibt den Rest: 17 // 5 ist 3, 17 % 5 ist 2.'
		},
		modules: ['values/operators-and-expressions'],
		docs: ['reference:arithmetic', 'divmod'],
		see: ['operator']
	},
	{
		id: 'augmented-assignment',
		term: { en: 'augmented assignment', de: 'erweiterte Zuweisung' },
		definition: {
			en: 'count += 1 is short for count = count + 1: the name moves to the new value. -=, *= and the others work the same way. On a list, += changes the list in place instead, like extend.',
			de: 'count += 1 ist kurz für count = count + 1: Der Name wandert zum neuen Wert. -=, *= und die anderen funktionieren genauso. Bei einer Liste ändert += dagegen die Liste an Ort und Stelle, wie extend.'
		},
		modules: ['values/operators-and-expressions', 'lists/list-mutation'],
		docs: ['reference:augmented-assignment'],
		see: ['assignment']
	},
	{
		id: 'rounding',
		term: { en: 'rounding (round)', de: 'Runden (round)' },
		definition: {
			en: 'round(x, 2) rounds x to two digits after the point and gives a float; round(x) gives the nearest whole number as an int. Exactly halfway goes to the even number: round(2.5) is 2, round(3.5) is 4.',
			de: 'round(x, 2) rundet x auf zwei Nachkommastellen und gibt einen float; round(x) gibt die nächste ganze Zahl als int. Genau in der Mitte geht es zur geraden Zahl: round(2.5) ist 2, round(3.5) ist 4.'
		},
		modules: ['values/operators-and-expressions', 'stdlib/math'],
		docs: ['round'],
		see: ['floor-division']
	},
	{
		id: 'binary-hex',
		term: { en: 'binary, octal, hexadecimal', de: 'binär, oktal, hexadezimal' },
		definition: {
			en: 'Whole numbers written in base 2, 8 or 16 with 0b, 0o or 0x: 0b101 is 5, 0xff is 255. bin(), oct() and hex() give them as text.',
			de: 'Ganze Zahlen zur Basis 2, 8 oder 16, geschrieben mit 0b, 0o oder 0x: 0b101 ist 5, 0xff ist 255. bin(), oct() und hex() liefern sie als Text.'
		},
		modules: ['values/numbers-bits-notation'],
		docs: ['reference:integer-literals', 'bin', 'hex'],
		see: ['bitwise']
	},
	{
		id: 'bitwise',
		term: { en: 'bitwise operators', de: 'Bitoperatoren' },
		definition: {
			en: '& | ^ ~ << >> work on the binary digits (bits) of whole numbers. ~x is always -x - 1.',
			de: '& | ^ ~ << >> arbeiten mit den Binärziffern (Bits) ganzer Zahlen. ~x ist immer -x - 1.'
		},
		modules: ['values/numbers-bits-notation'],
		docs: ['reference:bitwise', 'types:bitwise'],
		see: ['binary-hex']
	},
	{
		id: 'scientific-notation',
		term: { en: 'scientific notation', de: 'wissenschaftliche Notation' },
		definition: {
			en: '1.5e3 means 1.5 times 10 to the power of 3, so 1500.0. print shows very large and very small floats this way, such as 1e+16.',
			de: '1.5e3 heißt 1.5 mal 10 hoch 3, also 1500.0. print zeigt sehr große und sehr kleine Floats so an, etwa 1e+16.'
		},
		modules: ['values/numbers-bits-notation'],
		docs: ['reference:float-literals']
	},
	{
		id: 'boolean',
		term: { en: 'boolean (bool)', de: 'Wahrheitswert (bool)' },
		definition: {
			en: 'One of the two values True and False, the answer to a yes/no question. Comparisons give booleans.',
			de: 'Einer der beiden Werte True und False, die Antwort auf eine Ja/Nein-Frage. Vergleiche ergeben Wahrheitswerte.'
		},
		modules: ['values/literals-and-types', 'decisions/booleans-comparisons'],
		docs: ['bool', 'types:truth'],
		see: ['comparison', 'truthiness']
	},
	{
		id: 'comparison',
		term: { en: 'comparison', de: 'Vergleich' },
		definition: {
			en: 'An expression with ==, !=, <, <=, > or >= that gives True or False. == compares, = assigns.',
			de: 'Ein Ausdruck mit ==, !=, <, <=, > oder >=, der True oder False ergibt. == vergleicht, = weist zu.'
		},
		modules: ['decisions/booleans-comparisons'],
		docs: ['reference:comparisons', 'types:comparisons'],
		see: ['boolean']
	},
	{
		id: 'condition',
		term: { en: 'condition', de: 'Bedingung' },
		definition: {
			en: 'The expression after if, elif or while that decides whether a block runs.',
			de: 'Der Ausdruck nach if, elif oder while, der entscheidet, ob ein Block läuft.'
		},
		modules: ['decisions/if-else', 'decisions/elif-chains'],
		docs: ['reference:if', 'tutorial:if'],
		see: ['block', 'comparison']
	},
	{
		id: 'conditional-expression',
		term: { en: 'conditional expression', de: 'bedingter Ausdruck' },
		definition: {
			en: 'A choice between two values in one line: a if condition else b is a when the condition is True, otherwise b. Unlike an if statement it has no blocks, and the else is required.',
			de: 'Eine Wahl zwischen zwei Werten in einer Zeile: a if condition else b ist a, wenn die Bedingung True ist, sonst b. Anders als eine if-Anweisung hat er keine Blöcke, und das else ist Pflicht.'
		},
		modules: ['decisions/if-else', 'functional/comprehensions-deep'],
		docs: ['reference:conditional'],
		see: ['condition']
	},
	{
		id: 'block',
		term: { en: 'block and indentation', de: 'Block und Einrückung' },
		definition: {
			en: 'Lines indented by the same amount (four spaces by convention) after a line ending in a colon. They belong together, for example under if, while or def.',
			de: 'Gleich weit eingerückte Zeilen (üblich sind vier Leerzeichen) nach einer Zeile mit Doppelpunkt. Sie gehören zusammen, etwa unter if, while oder def.'
		},
		modules: ['decisions/if-else'],
		docs: ['reference:indentation'],
		see: ['condition']
	},
	{
		id: 'elif-chain',
		term: { en: 'elif chain', de: 'elif-Kette' },
		definition: {
			en: 'if, elif … else: the conditions are checked from the top, and only the block of the first true one runs.',
			de: 'if, elif … else: Die Bedingungen werden von oben geprüft, und nur der Block der ersten wahren läuft.'
		},
		modules: ['decisions/elif-chains'],
		docs: ['tutorial:if'],
		see: ['condition']
	},
	{
		id: 'logical-operators',
		term: { en: 'logical operators', de: 'logische Operatoren' },
		definition: {
			en: 'and, or and not combine truth values. not is worked out first, then and, then or.',
			de: 'and, or und not verbinden Wahrheitswerte. not wird zuerst ausgewertet, dann and, dann or.'
		},
		modules: ['decisions/nested-and-compound'],
		docs: ['reference:boolean', 'types:boolean-ops'],
		see: ['short-circuit', 'truthiness']
	},
	{
		id: 'truthiness',
		term: { en: 'truthiness', de: 'Wahrheitsgehalt' },
		definition: {
			en: 'How a value counts in a condition: 0, 0.0, "" and None count as false, nearly everything else as true. bool(value) shows it.',
			de: 'Wie ein Wert in einer Bedingung zählt: 0, 0.0, "" und None zählen als falsch, fast alles andere als wahr. bool(wert) zeigt es.'
		},
		modules: ['decisions/nested-and-compound'],
		docs: ['types:truth', 'bool'],
		see: ['boolean']
	},
	{
		id: 'short-circuit',
		term: { en: 'short-circuit evaluation', de: 'Kurzschlussauswertung' },
		definition: {
			en: 'and and or stop as soon as the result is clear; the right side is then not evaluated at all.',
			de: 'and und or hören auf, sobald das Ergebnis feststeht; die rechte Seite wird dann gar nicht ausgewertet.'
		},
		modules: ['decisions/nested-and-compound'],
		docs: ['reference:boolean'],
		see: ['logical-operators']
	},
	{
		id: 'debugging',
		term: { en: 'bug and debugging', de: 'Bug und Debugging' },
		definition: {
			en: 'A bug is a mistake that makes a program do the wrong thing; debugging is finding and fixing it, for example by tracing the program by hand or with print().',
			de: 'Ein Bug ist ein Fehler, durch den ein Programm das Falsche tut; Debugging heißt, ihn zu finden und zu beheben, etwa indem du das Programm von Hand oder mit print() verfolgst.'
		},
		modules: [
			'decisions/debugging-by-hand',
			'craft/testing-and-debugging',
			'on-your-computer/editors-vscode'
		],
		docs: ['print', 'lib:pdb'],
		see: ['breakpoint']
	},
	{
		id: 'while-loop',
		term: { en: 'while loop', de: 'while-Schleife' },
		definition: {
			en: 'A loop that checks its condition before every round and runs its body as long as the condition is true.',
			de: 'Eine Schleife, die vor jeder Runde ihre Bedingung prüft und ihren Rumpf ausführt, solange die Bedingung wahr ist.'
		},
		modules: ['loops/while-loop'],
		docs: ['reference:while'],
		see: ['for-loop', 'condition']
	},
	{
		id: 'for-loop',
		term: { en: 'for loop', de: 'for-Schleife' },
		definition: {
			en: 'A loop that takes the items of something (the numbers of a range, the characters of a string) one by one and runs its body once for each.',
			de: 'Eine Schleife, die die Elemente von etwas (die Zahlen eines range, die Zeichen eines Strings) nacheinander nimmt und ihren Rumpf für jedes einmal ausführt.'
		},
		modules: ['loops/for-and-range'],
		docs: ['reference:for', 'tutorial:for'],
		see: ['while-loop', 'loop-variable', 'range']
	},
	{
		id: 'loop-variable',
		term: { en: 'loop variable', de: 'Schleifenvariable' },
		definition: {
			en: 'The name a for loop points to the next item in every round. After the loop it keeps the last item.',
			de: 'Der Name, den eine for-Schleife in jeder Runde auf das nächste Element zeigen lässt. Nach der Schleife behält er das letzte Element.'
		},
		modules: ['loops/for-and-range'],
		docs: ['reference:for'],
		see: ['for-loop']
	},
	{
		id: 'range',
		term: { en: 'range()', de: 'range()' },
		definition: {
			en: 'Gives whole numbers from a start up to a stop, without the stop itself: range(4) is 0, 1, 2, 3, and range(2, 10, 3) is 2, 5, 8.',
			de: 'Liefert ganze Zahlen von einem Start bis zu einem Stopp, ohne den Stopp selbst: range(4) ist 0, 1, 2, 3, und range(2, 10, 3) ist 2, 5, 8.'
		},
		modules: ['loops/for-and-range'],
		docs: ['range', 'tutorial:range'],
		see: ['for-loop']
	},
	{
		id: 'accumulator',
		term: { en: 'accumulator', de: 'Akkumulator' },
		definition: {
			en: 'A variable that gets a start value before a loop and collects a result round by round, such as a running total.',
			de: 'Eine Variable, die vor einer Schleife einen Startwert bekommt und Runde für Runde ein Ergebnis sammelt, etwa eine laufende Summe.'
		},
		modules: ['loops/loop-patterns'],
		docs: ['reference:augmented-assignment'],
		see: ['augmented-assignment']
	},
	{
		id: 'nested-loop',
		term: { en: 'nested loop', de: 'verschachtelte Schleife' },
		definition: {
			en: 'A loop inside the body of another loop. The inner loop runs completely for every round of the outer one.',
			de: 'Eine Schleife im Rumpf einer anderen. Die innere läuft für jede Runde der äußeren komplett durch.'
		},
		modules: ['loops/loop-patterns'],
		docs: ['reference:for'],
		see: ['for-loop']
	},
	{
		id: 'break-continue',
		term: { en: 'break and continue', de: 'break und continue' },
		definition: {
			en: 'break leaves the innermost loop at once; continue skips the rest of the current round and goes on with the next one. while True: with a break inside runs until the break is reached.',
			de: 'break verlässt die innerste Schleife sofort; continue überspringt den Rest der aktuellen Runde und macht mit der nächsten weiter. while True: mit einem break darin läuft, bis das break erreicht wird.'
		},
		modules: ['loops/break-continue-pass'],
		docs: ['reference:break', 'reference:continue', 'tutorial:break-continue'],
		see: ['loop-else']
	},
	{
		id: 'pass',
		term: { en: 'pass', de: 'pass' },
		definition: {
			en: 'A statement that does nothing. It fills a block that must not be empty.',
			de: 'Eine Anweisung, die nichts tut. Sie füllt einen Block, der nicht leer sein darf.'
		},
		modules: ['loops/break-continue-pass'],
		docs: ['reference:pass', 'tutorial:pass'],
		see: ['block']
	},
	{
		id: 'loop-else',
		term: { en: 'else on a loop', de: 'else bei Schleifen' },
		definition: {
			en: 'The else block of a for or while loop runs when the loop ended without break.',
			de: 'Der else-Block einer for- oder while-Schleife läuft, wenn die Schleife ohne break zu Ende ging.'
		},
		modules: ['loops/loop-else'],
		docs: ['tutorial:loop-else'],
		see: ['break-continue']
	},
	{
		id: 'f-string',
		term: { en: 'f-string', de: 'f-String' },
		definition: {
			en: 'A string with an f before the quote: f"{name} is {age}". Each expression in braces is worked out and its value written into the text.',
			de: 'Ein String mit einem f vor dem Anführungszeichen: f"{name} is {age}". Jeder Ausdruck in geschweiften Klammern wird ausgerechnet und sein Wert in den Text geschrieben.'
		},
		modules: ['text/formatting'],
		docs: ['tutorial:f-strings', 'glossary:f-string'],
		see: ['format-spec', 'string']
	},
	{
		id: 'format-spec',
		term: { en: 'format spec', de: 'Formatangabe' },
		definition: {
			en: 'A short code after a colon in an f-string that decides how a value looks: {x:.2f} two decimals, {x:>8} right-aligned in 8 places, {x:,} with thousands commas.',
			de: 'Ein kurzer Code nach einem Doppelpunkt in einem f-String, der bestimmt, wie ein Wert aussieht: {x:.2f} zwei Nachkommastellen, {x:>8} rechtsbündig in 8 Stellen, {x:,} mit Tausenderkommas.'
		},
		modules: ['text/formatting'],
		docs: ['lib:format-spec'],
		see: ['f-string']
	},
	{
		id: 'unicode',
		term: { en: 'Unicode and code point', de: 'Unicode und Codepunkt' },
		definition: {
			en: 'Unicode gives every character its own number, its code point. ord("A") is 65 and chr(65) is "A"; strings compare by these numbers, so "Z" < "a".',
			de: 'Unicode gibt jedem Zeichen eine eigene Nummer, seinen Codepunkt. ord("A") ist 65 und chr(65) ist "A"; Strings werden nach diesen Nummern verglichen, deshalb gilt "Z" < "a".'
		},
		modules: ['text/text-checks'],
		docs: ['howto:unicode', 'ord', 'chr'],
		see: ['string']
	},
	{
		id: 'list',
		term: { en: 'list', de: 'Liste' },
		definition: {
			en: 'A value that holds other values in order, written [a, b, c]. A list is one object; a name points to the whole list, and the list can be changed.',
			de: 'Ein Wert, der andere Werte in einer Reihenfolge enthält, geschrieben [a, b, c]. Eine Liste ist ein Objekt; ein Name zeigt auf die ganze Liste, und die Liste lässt sich verändern.'
		},
		modules: ['lists/list-basics'],
		docs: ['tutorial:lists', 'types:list'],
		see: ['index', 'mutable']
	},
	{
		id: 'index',
		term: { en: 'index', de: 'Index' },
		definition: {
			en: 'The position of an item in a list or string, counted from 0. items[0] is the first item, items[-1] the last; an index that does not exist is an IndexError.',
			de: 'Die Position eines Elements in einer Liste oder einem String, gezählt ab 0. items[0] ist das erste Element, items[-1] das letzte; ein Index, den es nicht gibt, ist ein IndexError.'
		},
		modules: ['text/string-basics', 'lists/list-basics', 'lists/nested-lists'],
		docs: ['reference:subscriptions'],
		see: ['list', 'slice']
	},
	{
		id: 'slice',
		term: { en: 'slice', de: 'Slice' },
		definition: {
			en: 'A piece of a list or string, written items[start:stop:step]. The stop is not included, and a slice of a list is a new list.',
			de: 'Ein Stück einer Liste oder eines Strings, geschrieben items[start:stop:step]. Das Ende ist nicht enthalten, und ein Slice einer Liste ist eine neue Liste.'
		},
		modules: ['text/string-basics', 'lists/list-basics'],
		docs: ['reference:slicings'],
		see: ['index']
	},
	{
		id: 'enumerate',
		term: { en: 'enumerate()', de: 'enumerate()' },
		definition: {
			en: 'A built-in function that numbers the items of a list for a for loop: for number, item in enumerate(items, start=1). Without start the numbers begin at 0, so they are the indexes.',
			de: 'Eine eingebaute Funktion, die die Elemente einer Liste für eine for-Schleife nummeriert: for number, item in enumerate(items, start=1). Ohne start beginnen die Zahlen bei 0, sind also die Indizes.'
		},
		modules: ['lists/list-basics'],
		docs: ['enumerate'],
		see: ['index', 'for-loop']
	},
	{
		id: 'split-and-join',
		term: { en: 'split() and join()', de: 'split() und join()' },
		definition: {
			en: 'Two string methods that turn text into a list and back: "a b".split() is [\'a\', \'b\'], and ", ".join(words) glues a list of strings with ", " between the items.',
			de: 'Zwei String-Methoden, die Text in eine Liste verwandeln und zurück: "a b".split() ist [\'a\', \'b\'], und ", ".join(words) klebt eine Liste von Strings mit ", " zwischen den Elementen zusammen.'
		},
		modules: ['lists/list-basics'],
		docs: ['str.split', 'str.join'],
		see: ['list', 'method']
	},
	{
		id: 'method',
		term: { en: 'method', de: 'Methode' },
		definition: {
			en: 'A function that belongs to an object and is called with a dot, such as items.append(4). Many list methods change the list and return None.',
			de: 'Eine Funktion, die zu einem Objekt gehört und mit einem Punkt aufgerufen wird, etwa items.append(4). Viele Listenmethoden ändern die Liste und geben None zurück.'
		},
		modules: ['text/string-methods', 'lists/list-mutation', 'objects/objects-and-methods'],
		docs: ['types:str-methods', 'tutorial:more-on-lists', 'glossary:method'],
		see: ['function-call']
	},
	{
		id: 'mutable',
		term: { en: 'mutable', de: 'veränderbar (mutable)' },
		definition: {
			en: 'Can be changed after it was made. A list is mutable: append or items[0] = x change the same object. Numbers and strings are not; an operation on them makes a new object.',
			de: 'Lässt sich ändern, nachdem es erzeugt wurde. Eine Liste ist veränderbar: append oder items[0] = x ändern dasselbe Objekt. Zahlen und Strings sind es nicht; eine Operation mit ihnen erzeugt ein neues Objekt.'
		},
		modules: ['lists/list-mutation'],
		docs: ['glossary:mutable', 'types:mutable-sequence'],
		see: ['alias', 'object']
	},
	{
		id: 'alias',
		term: { en: 'alias', de: 'Alias' },
		definition: {
			en: 'A second name for the same object. After b = a, both names point to one list, so a change made through b shows through a. Assignment never copies.',
			de: 'Ein zweiter Name für dasselbe Objekt. Nach b = a zeigen beide Namen auf eine Liste, deshalb ist eine Änderung über b auch über a zu sehen. Eine Zuweisung kopiert nie.'
		},
		modules: ['lists/list-mutation', 'lists/nested-lists'],
		docs: ['reference:assignment'],
		see: ['mutable', 'shallow-copy']
	},
	{
		id: 'shallow-copy',
		term: { en: 'shallow copy', de: 'flache Kopie' },
		definition: {
			en: 'A new list with the same items: items.copy(), list(items) or items[:]. Lists inside it are not copied but shared; copy.deepcopy copies them too.',
			de: 'Eine neue Liste mit denselben Elementen: items.copy(), list(items) oder items[:]. Listen darin werden nicht kopiert, sondern geteilt; copy.deepcopy kopiert auch sie.'
		},
		modules: ['lists/list-mutation', 'lists/nested-lists'],
		docs: ['lib:copy'],
		see: ['alias', 'nested-list']
	},
	{
		id: 'nested-list',
		term: { en: 'nested list', de: 'verschachtelte Liste' },
		definition: {
			en: 'A list whose items are lists, such as a grid of rows: grid[row][col] reaches one cell. [[0] * 3] * 3 repeats one row three times instead of making three.',
			de: 'Eine Liste, deren Elemente Listen sind, etwa ein Raster aus Zeilen: grid[row][col] erreicht eine Zelle. [[0] * 3] * 3 wiederholt eine Zeile dreimal, statt drei zu erzeugen.'
		},
		modules: ['lists/nested-lists'],
		docs: ['tutorial:more-on-lists'],
		see: ['list', 'shallow-copy']
	},
	{
		id: 'linear-search',
		term: { en: 'linear search', de: 'lineare Suche' },
		definition: {
			en: 'Looking at the items one after the other until the wanted one is found or the list ends. in and index() search this way.',
			de: 'Die Elemente eines nach dem anderen ansehen, bis das gesuchte gefunden ist oder die Liste endet. in und index() suchen so.'
		},
		modules: ['lists/sort-and-search'],
		docs: ['reference:membership'],
		see: ['algorithm']
	},
	{
		id: 'list-comprehension',
		term: { en: 'list comprehension', de: 'List Comprehension' },
		definition: {
			en: 'A short way to build a list from another: [x * 2 for x in items if x > 0]. It does the same as an empty list, a loop and append.',
			de: 'Eine kurze Art, eine Liste aus einer anderen zu bauen: [x * 2 for x in items if x > 0]. Sie tut dasselbe wie eine leere Liste, eine Schleife und append.'
		},
		modules: ['lists/list-comprehensions'],
		docs: ['tutorial:list-comprehensions', 'glossary:list-comprehension'],
		see: ['list', 'for-loop']
	},
	{
		id: 'tuple',
		term: { en: 'tuple', de: 'Tupel' },
		definition: {
			en: 'An ordered record that cannot be changed, written (2026, 12, 28). The comma makes the tuple, so a tuple with one item is written (5,).',
			de: 'Ein geordneter Datensatz, der sich nicht ändern lässt, geschrieben (2026, 12, 28). Das Komma macht das Tupel, deshalb schreibt man ein Tupel mit einem Element (5,).'
		},
		modules: ['collections/tuples'],
		docs: ['tutorial:tuples', 'types:tuple'],
		see: ['unpacking', 'list']
	},
	{
		id: 'unpacking',
		term: { en: 'unpacking', de: 'Entpacken' },
		definition: {
			en: 'Giving each item of a tuple or list its own name in one assignment: year, month, day = date. a, b = b, a swaps two names. With a star, first, *rest = row collects the rest in a list.',
			de: 'Jedem Element eines Tupels oder einer Liste in einer Zuweisung einen eigenen Namen geben: year, month, day = date. a, b = b, a tauscht zwei Namen. Mit Stern sammelt first, *rest = row den Rest in einer Liste.'
		},
		modules: ['values/variables-and-names', 'collections/tuples', 'collections/dict-iteration'],
		docs: ['tutorial:tuples'],
		see: ['tuple']
	},
	{
		id: 'set',
		term: { en: 'set', de: 'Set (Menge)' },
		definition: {
			en: 'A collection that holds each value once, with no order and no index: {1, 2, 3}. | gives the union, & the intersection, - the difference. set() is the empty set; {} is an empty dict.',
			de: 'Eine Sammlung, die jeden Wert einmal enthält, ohne Reihenfolge und ohne Index: {1, 2, 3}. | ergibt die Vereinigung, & die Schnittmenge, - die Differenz. set() ist das leere Set; {} ist ein leeres Dict.'
		},
		modules: ['collections/sets'],
		docs: ['tutorial:sets', 'types:set'],
		see: ['hashable']
	},
	{
		id: 'dictionary',
		term: { en: 'dictionary (dict)', de: 'Dictionary (dict)' },
		definition: {
			en: 'A collection of entries, each a key and the value stored under it: {"tea": 2.5}. d[key] looks a value up, a missing key is a KeyError, and d.get(key, default) gives the default instead.',
			de: 'Eine Sammlung von Einträgen, jeder ein Schlüssel und der Wert darunter: {"tea": 2.5}. d[key] schlägt einen Wert nach, ein fehlender Schlüssel ist ein KeyError, und d.get(key, default) gibt stattdessen den Standardwert.'
		},
		modules: ['collections/dict-basics', 'collections/dict-iteration'],
		docs: ['tutorial:dictionaries', 'types:dict'],
		see: ['key', 'hashable']
	},
	{
		id: 'key',
		term: { en: 'key', de: 'Schlüssel' },
		definition: {
			en: 'The name an entry of a dictionary is looked up by. Each key appears once, assigning to it again replaces its value, and in looks at the keys, not the values.',
			de: 'Der Name, unter dem ein Eintrag eines Dictionarys nachgeschlagen wird. Jeder Schlüssel kommt einmal vor, eine neue Zuweisung ersetzt seinen Wert, und in prüft die Schlüssel, nicht die Werte.'
		},
		modules: ['collections/dict-basics'],
		docs: ['tutorial:dictionaries'],
		see: ['dictionary']
	},
	{
		id: 'zip',
		term: { en: 'zip()', de: 'zip()' },
		definition: {
			en: 'A built-in function that walks through several lists at once and hands out tuples: the first items, then the second ones. It stops at the shortest list; dict(zip(keys, values)) builds a dictionary.',
			de: 'Eine eingebaute Funktion, die mehrere Listen gleichzeitig durchgeht und Tupel herausgibt: die ersten Elemente, dann die zweiten. Sie hört bei der kürzesten Liste auf; dict(zip(keys, values)) baut ein Dictionary.'
		},
		modules: ['collections/dict-basics'],
		docs: ['zip', 'dict'],
		see: ['tuple', 'dictionary']
	},
	{
		id: 'hashable',
		term: { en: 'hashable', de: 'hashbar (hashable)' },
		definition: {
			en: 'Usable as a set element or a dictionary key. Values that cannot change, such as numbers, strings and tuples of them, are hashable; a list is not.',
			de: 'Als Element eines Sets oder als Schlüssel eines Dictionarys verwendbar. Werte, die sich nicht ändern können, etwa Zahlen, Strings und Tupel daraus, sind hashbar; eine Liste nicht.'
		},
		modules: ['collections/sets', 'collections/dict-basics'],
		docs: ['glossary:hashable'],
		see: ['set', 'key', 'mutable']
	},
	{
		id: 'grouping',
		term: { en: 'grouping (dict of lists)', de: 'Gruppieren (Dict von Listen)' },
		definition: {
			en: 'Sorting records into a dict of lists by one field: make an empty list the first time a key turns up, then append. by_city["Oslo"] holds the names of everyone in Oslo.',
			de: 'Datensätze nach einem Feld in ein Dict von Listen einsortieren: beim ersten Auftauchen eines Schlüssels eine leere Liste anlegen, dann anhängen. by_city["Oslo"] hält die Namen aller in Oslo.'
		},
		modules: ['collections/nested-data'],
		docs: ['tutorial:dictionaries'],
		see: ['record', 'dictionary']
	},
	{
		id: 'record',
		term: { en: 'record (list of dicts)', de: 'Datensatz (Liste von Dicts)' },
		definition: {
			en: 'One row of data, often a dict such as {"title": "Dune", "year": 1965}. A list of such dicts with the same keys is a table: books[1]["title"] reads one field.',
			de: 'Eine Zeile von Daten, oft ein Dict wie {"title": "Dune", "year": 1965}. Eine Liste solcher Dicts mit denselben Schlüsseln ist eine Tabelle: books[1]["title"] liest ein Feld.'
		},
		modules: ['collections/nested-data'],
		docs: ['tutorial:dictionaries'],
		see: ['dictionary', 'nested-list']
	},
	{
		id: 'function',
		term: { en: 'function', de: 'Funktion' },
		definition: {
			en: 'A named block of code that you define once with def and run with a call as often as you like. Defining it runs nothing yet.',
			de: 'Ein benannter Codeblock, den du einmal mit def definierst und mit einem Aufruf beliebig oft ausführst. Das Definieren führt noch nichts aus.'
		},
		modules: ['functions/why-functions', 'functions/def-and-return'],
		docs: ['tutorial:functions', 'reference:def'],
		see: ['function-call', 'parameter', 'return-value']
	},
	{
		id: 'parameter',
		term: { en: 'parameter', de: 'Parameter' },
		definition: {
			en: 'A name in the def line of a function. On every call it points to the argument given for it.',
			de: 'Ein Name in der def-Zeile einer Funktion. Bei jedem Aufruf zeigt er auf das Argument, das dafür übergeben wird.'
		},
		modules: ['functions/def-and-return', 'functions/parameters-and-arguments'],
		docs: ['glossary:parameter'],
		see: ['argument', 'default-value']
	},
	{
		id: 'argument',
		term: { en: 'argument', de: 'Argument' },
		definition: {
			en: 'A value passed in a call. It goes to a parameter by its position or, written as name=value, by name (a keyword argument).',
			de: 'Ein Wert, der in einem Aufruf übergeben wird. Er geht nach seiner Position an einen Parameter oder, als name=wert geschrieben, nach Namen (ein Schlüsselwortargument).'
		},
		modules: ['functions/def-and-return', 'functions/parameters-and-arguments'],
		docs: ['glossary:argument', 'tutorial:keyword-args'],
		see: ['parameter']
	},
	{
		id: 'keyword-argument',
		term: { en: 'keyword argument', de: 'Schlüsselwortargument' },
		definition: {
			en: 'An argument passed with its name, as name=value: print("a", "b", sep="-") prints a-b. Keyword arguments come after the positional ones.',
			de: 'Ein Argument, das mit seinem Namen übergeben wird, als name=wert: print("a", "b", sep="-") gibt a-b aus. Schlüsselwortargumente stehen nach den Positionsargumenten.'
		},
		modules: ['start/first-script', 'functions/parameters-and-arguments'],
		docs: ['tutorial:keyword-args', 'print'],
		see: ['argument']
	},
	{
		id: 'keyword-only',
		term: { en: 'keyword-only parameter', de: 'Nur-Schlüsselwort-Parameter' },
		definition: {
			en: 'A parameter after a bare * in the def line: it must be passed by name. In def pay(amount, *, tip=0), pay(20, tip=3) works and pay(20, 3) is a TypeError. Parameters before a / are positional-only.',
			de: 'Ein Parameter nach einem einzelnen * in der def-Zeile: Er muss mit Namen übergeben werden. Bei def pay(amount, *, tip=0) funktioniert pay(20, tip=3), und pay(20, 3) ist ein TypeError. Parameter vor einem / sind nur nach Position erlaubt.'
		},
		modules: ['functions/parameters-and-arguments'],
		docs: ['tutorial:special-parameters'],
		see: ['keyword-argument', 'parameter']
	},
	{
		id: 'docstring',
		term: { en: 'docstring', de: 'Docstring' },
		definition: {
			en: "A string as the first line of a function body, usually in triple quotes: the function's documentation. help(name) prints the signature and the docstring.",
			de: 'Ein String als erste Zeile eines Funktionsrumpfs, meist in dreifachen Anführungszeichen: die Dokumentation der Funktion. help(name) gibt die Signatur und den Docstring aus.'
		},
		modules: ['functions/parameters-and-arguments'],
		docs: ['tutorial:docstrings', 'help'],
		see: ['function']
	},
	{
		id: 'return-value',
		term: { en: 'return value', de: 'Rückgabewert' },
		definition: {
			en: 'The value a function hands back to the place of the call with return. return also ends the function. Without return a function gives None. return low, high hands back one tuple, which low, high = f() unpacks.',
			de: 'Der Wert, den eine Funktion mit return an die Stelle des Aufrufs zurückgibt. return beendet die Funktion auch. Ohne return gibt eine Funktion None zurück. return low, high gibt ein Tupel zurück, das low, high = f() entpackt.'
		},
		modules: ['functions/def-and-return'],
		docs: ['reference:return'],
		see: ['function', 'none', 'unpacking']
	},
	{
		id: 'default-value',
		term: { en: 'default value', de: 'Standardwert' },
		definition: {
			en: 'A value for a parameter in the def line, used when a call gives no argument for it. It is made once, when def runs, so a list as default is shared by all calls.',
			de: 'Ein Wert für einen Parameter in der def-Zeile, der gilt, wenn ein Aufruf kein Argument dafür angibt. Er wird einmal angelegt, wenn def läuft, darum teilen sich alle Aufrufe eine Liste als Standardwert.'
		},
		modules: ['functions/parameters-and-arguments'],
		docs: ['tutorial:default-args'],
		see: ['parameter']
	},
	{
		id: 'args-kwargs',
		term: { en: '*args and **kwargs', de: '*args und **kwargs' },
		definition: {
			en: 'Parameters that collect the extra positional arguments of a call in a tuple (*args) and the extra keyword arguments in a dict (**kwargs).',
			de: 'Parameter, die die zusätzlichen Positionsargumente eines Aufrufs in einem Tupel (*args) und die zusätzlichen Schlüsselwortargumente in einem Dict (**kwargs) sammeln.'
		},
		modules: ['functions/args-kwargs'],
		docs: ['tutorial:arbitrary-args', 'tutorial:unpacking-args'],
		see: ['argument']
	},
	{
		id: 'frame',
		term: { en: 'frame', de: 'Frame' },
		definition: {
			en: 'The box of names that one function call gets. It appears when the call starts and goes away when the call returns.',
			de: 'Der Kasten mit den Namen, den ein Funktionsaufruf bekommt. Er entsteht beim Aufruf und verschwindet, wenn der Aufruf zurückkehrt.'
		},
		modules: ['functions/def-and-return', 'functions/scope'],
		docs: ['tutorial:scopes'],
		see: ['scope', 'call-stack']
	},
	{
		id: 'scope',
		term: { en: 'scope (local and global)', de: 'Gültigkeitsbereich (lokal und global)' },
		definition: {
			en: "Where a name can be used. A name assigned inside a function is local to that call's frame; a name assigned outside every function is global.",
			de: 'Wo ein Name benutzt werden kann. Ein in einer Funktion zugewiesener Name ist lokal im Frame dieses Aufrufs; ein außerhalb aller Funktionen zugewiesener Name ist global.'
		},
		modules: ['functions/scope'],
		docs: ['tutorial:scopes', 'reference:global'],
		see: ['frame']
	},
	{
		id: 'recursion',
		term: { en: 'recursion', de: 'Rekursion' },
		definition: {
			en: 'A function that calls itself on a smaller problem. A base case answers without a further call and ends the chain.',
			de: 'Eine Funktion, die sich für ein kleineres Problem selbst aufruft. Ein Basisfall antwortet ohne weiteren Aufruf und beendet die Kette.'
		},
		modules: ['functions/recursion'],
		docs: ['RecursionError'],
		see: ['call-stack']
	},
	{
		id: 'call-stack',
		term: { en: 'call stack', de: 'Aufrufstapel' },
		definition: {
			en: 'The pile of frames of the calls that are running. Each call puts a frame on top, each return takes it off.',
			de: 'Der Stapel der Frames der laufenden Aufrufe. Jeder Aufruf legt einen Frame oben drauf, jedes return nimmt ihn wieder weg.'
		},
		modules: ['functions/recursion'],
		see: ['frame', 'recursion']
	},
	{
		id: 'exception-propagation',
		term: { en: 'exception and the call stack', de: 'Exception und der Aufrufstapel' },
		definition: {
			en: 'An exception ends the function where it is raised and passes to its caller, then to that caller, until something handles it or it reaches the top and the program stops with a traceback.',
			de: 'Eine Exception beendet die Funktion, in der sie ausgelöst wird, und geht an deren Aufrufer, dann an dessen Aufrufer, bis etwas sie behandelt oder sie oben ankommt und das Programm mit einem Traceback stoppt.'
		},
		modules: ['errors/exceptions-intro', 'craft/raise-and-propagate'],
		docs: ['tutorial:exceptions'],
		see: ['runtime-error', 'call-stack', 'try-except']
	},
	{
		id: 'try-except',
		term: { en: 'try and except', de: 'try und except' },
		definition: {
			en: 'try: runs a block; if it raises the exception named after except, the rest of the block is skipped, the except block runs and the program goes on. Other kinds still stop the program.',
			de: 'try: führt einen Block aus; löst er die nach except genannte Exception aus, wird der Rest des Blocks übersprungen, der except-Block läuft und das Programm geht weiter. Andere Arten halten das Programm weiterhin an.'
		},
		modules: ['errors/try-except', 'errors/defensive-input'],
		docs: ['tutorial:handling-exceptions', 'reference:try'],
		see: ['exception-hierarchy', 'eafp-lbyl']
	},
	{
		id: 'exception-hierarchy',
		term: { en: 'exception hierarchy', de: 'Hierarchie der Exceptions' },
		definition: {
			en: 'Exception types form a tree: KeyError and IndexError are kinds of LookupError, nearly all are kinds of Exception. except LookupError catches both, and the first matching except clause wins.',
			de: 'Exception-Typen bilden einen Baum: KeyError und IndexError sind Arten von LookupError, fast alle sind Arten von Exception. except LookupError fängt beide, und die erste passende except-Klausel gewinnt.'
		},
		modules: ['errors/exception-hierarchy'],
		docs: ['exceptions:hierarchy'],
		see: ['try-except']
	},
	{
		id: 'eafp-lbyl',
		term: { en: 'EAFP and LBYL', de: 'EAFP und LBYL' },
		definition: {
			en: 'Two styles: look before you leap (check first, e.g. isdigit() before int()) or ask forgiveness (just try int() and catch the ValueError). Python code often prefers the second.',
			de: 'Zwei Stile: erst schauen, dann springen (zuerst prüfen, etwa isdigit() vor int()) oder um Verzeihung bitten (int() einfach versuchen und den ValueError abfangen). Python-Code bevorzugt oft den zweiten.'
		},
		modules: ['errors/try-except', 'errors/defensive-input'],
		docs: ['glossary:eafp', 'glossary:lbyl'],
		see: ['try-except']
	},
	{
		id: 'assert',
		term: { en: 'assert', de: 'assert' },
		definition: {
			en: 'assert condition, "message" stops the program with an AssertionError when the condition is false. It checks your own assumptions, not input: python -O skips every assert.',
			de: 'assert condition, "message" stoppt das Programm mit einem AssertionError, wenn die Bedingung falsch ist. Es prüft deine eigenen Annahmen, keine Eingaben: python -O überspringt jedes assert.'
		},
		modules: ['errors/defensive-input'],
		docs: ['reference:assert', 'AssertionError'],
		see: ['try-except']
	},
	{
		id: 'module',
		term: { en: 'module', de: 'Modul' },
		definition: {
			en: 'A file of Python code with names in it: functions, values and more. import math binds the name math to the module, and math.pi reaches a name inside it.',
			de: 'Eine Datei mit Python-Code und Namen darin: Funktionen, Werte und mehr. import math bindet den Namen math an das Modul, und math.pi erreicht einen Namen darin.'
		},
		modules: ['stdlib/import-and-namespaces', 'craft/own-modules'],
		docs: ['tutorial:modules', 'glossary:module'],
		see: ['import', 'namespace', 'standard-library']
	},
	{
		id: 'import',
		term: { en: 'import', de: 'import' },
		definition: {
			en: 'The statement that loads a module and binds a name: import math binds math, from math import sqrt binds sqrt directly, import math as m binds the alias m.',
			de: 'Die Anweisung, die ein Modul lädt und einen Namen bindet: import math bindet math, from math import sqrt bindet sqrt direkt, import math as m bindet den Alias m.'
		},
		modules: ['stdlib/import-and-namespaces'],
		docs: ['reference:import'],
		see: ['module']
	},
	{
		id: 'namespace',
		term: { en: 'namespace', de: 'Namensraum' },
		definition: {
			en: 'A collection of names that belongs to one place, such as a module or a function call. The same name can mean different things in different namespaces: your pi and math.pi.',
			de: 'Eine Sammlung von Namen, die zu einem Ort gehört, etwa einem Modul oder einem Funktionsaufruf. Derselbe Name kann in verschiedenen Namensräumen Verschiedenes bedeuten: dein pi und math.pi.'
		},
		modules: ['stdlib/import-and-namespaces', 'functions/scope'],
		docs: ['glossary:namespace', 'tutorial:scopes'],
		see: ['module', 'scope']
	},
	{
		id: 'standard-library',
		term: { en: 'standard library', de: 'Standardbibliothek' },
		definition: {
			en: 'The modules that come with Python, such as math, random, datetime and collections. They need an import but no installation.',
			de: 'Die Module, die mit Python mitkommen, etwa math, random, datetime und collections. Sie brauchen ein import, aber keine Installation.'
		},
		modules: ['stdlib/import-and-namespaces', 'stdlib/math'],
		docs: ['lib:index', 'tutorial:stdlib'],
		see: ['module']
	},
	{
		id: 'seed',
		term: { en: 'seed (pseudo-random)', de: 'Seed (pseudozufällig)' },
		definition: {
			en: 'The start number of the formula behind the random module. Its numbers only look random; after random.seed(7) the sequence is the same on every run, which makes a program testable.',
			de: 'Die Startzahl der Formel hinter dem Modul random. Seine Zahlen sehen nur zufällig aus; nach random.seed(7) ist die Folge bei jedem Lauf gleich, und das macht ein Programm prüfbar.'
		},
		modules: ['stdlib/random'],
		docs: ['random.seed'],
		see: ['standard-library']
	},
	{
		id: 'timedelta',
		term: { en: 'date and timedelta', de: 'date und timedelta' },
		definition: {
			en: 'Types from datetime: a date is a day in the calendar, a timedelta a length of time. A date plus a timedelta is a date, a date minus a date is a timedelta with .days.',
			de: 'Typen aus datetime: ein date ist ein Tag im Kalender, ein timedelta eine Zeitspanne. Ein Datum plus ein timedelta ist ein Datum, ein Datum minus ein Datum ist ein timedelta mit .days.'
		},
		modules: ['stdlib/datetime'],
		docs: ['datetime.date', 'datetime.timedelta'],
		see: ['standard-library']
	},
	{
		id: 'counter',
		term: { en: 'Counter', de: 'Counter' },
		definition: {
			en: 'A dictionary from the collections module that counts: Counter(words) counts a list in one call, a missing key is 0, and most_common(n) gives the n biggest counts.',
			de: 'Ein Dictionary aus dem Modul collections, das zählt: Counter(words) zählt eine Liste in einem Aufruf, ein fehlender Schlüssel ist 0, und most_common(n) gibt die n größten Anzahlen.'
		},
		modules: ['stdlib/collections-module', 'collections/dict-iteration'],
		docs: ['collections.Counter'],
		see: ['dictionary']
	},
	{
		id: 'file-object',
		term: { en: 'file and file object', de: 'Datei und Dateiobjekt' },
		definition: {
			en: 'A file is named text (or other data) on the disk that outlives the program. open(name, encoding="utf-8") gives a file object to read or write it: read() returns the whole text, a for loop gives the lines with their "\\n".',
			de: 'Eine Datei ist benannter Text (oder andere Daten) auf der Festplatte, der das Programm überdauert. open(name, encoding="utf-8") gibt ein Dateiobjekt, um sie zu lesen oder zu schreiben: read() liefert den ganzen Text, eine for-Schleife die Zeilen mit ihrem "\\n".'
		},
		modules: ['files-data/text-files', 'files-data/pathlib'],
		docs: ['open', 'glossary:file-object'],
		see: ['with-statement', 'file-mode']
	},
	{
		id: 'with-statement',
		term: { en: 'with statement', de: 'with-Anweisung' },
		definition: {
			en: 'with open(...) as f: opens a file for the indented block and closes it when the block ends, even when an error stops the block. Afterwards f.closed is True.',
			de: 'with open(...) as f: öffnet eine Datei für den eingerückten Block und schließt sie, wenn der Block endet, auch wenn ein Fehler den Block abbricht. Danach ist f.closed True.'
		},
		modules: ['files-data/text-files'],
		docs: ['reference:with'],
		see: ['file-object']
	},
	{
		id: 'file-mode',
		term: { en: 'file mode', de: 'Dateimodus' },
		definition: {
			en: 'The second argument of open(): "r" reads (the default), "w" creates the file or empties it, "a" appends to its end. write() adds no line break.',
			de: 'Das zweite Argument von open(): "r" liest (der Standard), "w" legt die Datei an oder leert sie, "a" hängt an ihr Ende an. write() fügt keinen Zeilenumbruch hinzu.'
		},
		modules: ['files-data/text-files'],
		docs: ['open'],
		see: ['file-object']
	},
	{
		id: 'csv',
		term: { en: 'CSV', de: 'CSV' },
		definition: {
			en: 'Comma-separated values: a table as text, one row per line, usually with a header row. The csv module reads it correctly (quoted values may contain commas); every value it reads is a string.',
			de: 'Comma-separated values: eine Tabelle als Text, eine Zeile pro Zeile der Tabelle, meist mit einer Kopfzeile. Das Modul csv liest sie richtig (Werte in Anführungszeichen dürfen Kommas enthalten); jeder gelesene Wert ist ein String.'
		},
		modules: ['files-data/csv'],
		docs: ['lib:csv', 'csv.DictReader'],
		see: ['file-object', 'json']
	},
	{
		id: 'json',
		term: { en: 'JSON', de: 'JSON' },
		definition: {
			en: 'Nested data written as text: objects, arrays, strings in double quotes, numbers, true, false and null, which become dict, list, str, int or float, True, False and None. json.loads/json.dumps convert strings, json.load/json.dump files.',
			de: 'Verschachtelte Daten als Text: Objekte, Arrays, Strings in doppelten Anführungszeichen, Zahlen, true, false und null, die zu dict, list, str, int oder float, True, False und None werden. json.loads/json.dumps wandeln Strings um, json.load/json.dump Dateien.'
		},
		modules: ['files-data/json', 'collections/nested-data'],
		docs: ['lib:json', 'tutorial:json'],
		see: ['csv', 'dictionary']
	},
	{
		id: 'path',
		term: { en: 'path and working directory', de: 'Pfad und Arbeitsverzeichnis' },
		definition: {
			en: 'A path names where a file lives, as in logs/monday.txt. A relative path starts at the working directory, the folder the program runs in. pathlib.Path joins parts with /, on any operating system.',
			de: 'Ein Pfad nennt, wo eine Datei liegt, etwa logs/monday.txt. Ein relativer Pfad beginnt im Arbeitsverzeichnis, dem Ordner, in dem das Programm läuft. pathlib.Path verbindet Teile mit /, auf jedem Betriebssystem.'
		},
		modules: ['files-data/pathlib'],
		docs: ['lib:pathlib', 'pathlib.Path'],
		see: ['file-object']
	},
	{
		id: 'regular-expression',
		term: { en: 'regular expression (pattern)', de: 'regulärer Ausdruck (Muster)' },
		definition: {
			en: 'A small language that describes the shape of text, written as a raw string such as r"\\d+". re.search finds the first match (or None), re.findall all matches as strings, re.sub replaces them.',
			de: 'Eine kleine Sprache, die die Form von Text beschreibt, geschrieben als Raw-String wie r"\\d+". re.search findet den ersten Treffer (oder None), re.findall alle Treffer als Strings, re.sub ersetzt sie.'
		},
		modules: ['files-data/re'],
		docs: ['lib:re', 'howto:regex']
	},
	{
		id: 'class',
		term: { en: 'class', de: 'Klasse' },
		definition: {
			en: 'A type you define yourself with the class statement: it bundles data (attributes) and the functions that work on it (methods). Calling the class, such as Account("Ada", 50), makes a new object of that type.',
			de: 'Ein Typ, den du selbst mit der class-Anweisung definierst: Er bündelt Daten (Attribute) und die Funktionen, die mit ihnen arbeiten (Methoden). Ein Aufruf der Klasse, etwa Account("Ada", 50), erzeugt ein neues Objekt dieses Typs.'
		},
		modules: ['objects/classes-init'],
		docs: ['tutorial:classes', 'reference:class', 'glossary:class'],
		see: ['instance', 'method', 'type']
	},
	{
		id: 'instance',
		term: { en: 'instance', de: 'Instanz' },
		definition: {
			en: 'An object made from a class. Every instance has its own attributes, so changing one instance leaves the others alone. type(obj) names its class.',
			de: 'Ein Objekt, das aus einer Klasse erzeugt wurde. Jede Instanz hat eigene Attribute, eine Änderung an einer Instanz lässt die anderen also unberührt. type(obj) nennt ihre Klasse.'
		},
		modules: ['objects/classes-init', 'objects/class-vs-instance-vars'],
		docs: ['tutorial:instance-objects'],
		see: ['class', 'attribute']
	},
	{
		id: 'attribute',
		term: { en: 'attribute', de: 'Attribut' },
		definition: {
			en: 'A name that belongs to an object, read and set with a dot: acc.balance, (3 + 4j).real. Methods are attributes too; dir(obj) lists the names an object has.',
			de: 'Ein Name, der zu einem Objekt gehört, gelesen und gesetzt mit einem Punkt: acc.balance, (3 + 4j).real. Auch Methoden sind Attribute; dir(obj) listet die Namen, die ein Objekt hat.'
		},
		modules: ['objects/objects-and-methods', 'objects/classes-init'],
		docs: ['glossary:attribute', 'reference:attribute-references', 'dir'],
		see: ['method', 'instance']
	},
	{
		id: 'self',
		term: { en: 'self', de: 'self' },
		definition: {
			en: 'The first parameter of a method: the object the method was called on. acc.deposit(20) runs Account.deposit(acc, 20), so inside, self is acc and self.balance is its attribute.',
			de: 'Der erste Parameter einer Methode: das Objekt, auf dem die Methode aufgerufen wurde. acc.deposit(20) führt Account.deposit(acc, 20) aus, darin ist self also acc und self.balance sein Attribut.'
		},
		modules: ['objects/classes-init'],
		docs: ['tutorial:random-remarks', 'tutorial:method-objects'],
		see: ['method', 'init']
	},
	{
		id: 'init',
		term: { en: '__init__', de: '__init__' },
		definition: {
			en: 'The method Python calls by itself right after it made a new instance, with the arguments given to the class. It sets the starting attributes on self and returns None.',
			de: 'Die Methode, die Python von selbst aufruft, gleich nachdem es eine neue Instanz erzeugt hat, mit den Argumenten, die der Klasse übergeben wurden. Sie setzt die Startattribute an self und gibt None zurück.'
		},
		modules: ['objects/classes-init'],
		docs: ['object.__init__', 'tutorial:class-objects'],
		see: ['self', 'special-method']
	},
	{
		id: 'class-variable',
		term: { en: 'class variable', de: 'Klassenvariable' },
		definition: {
			en: 'A name assigned in the class body: it lives once, on the class, and every instance finds it unless the instance has its own attribute of that name. A list there is shared by all instances.',
			de: 'Ein Name, der im Klassenkörper zugewiesen wird: Es gibt ihn einmal, an der Klasse, und jede Instanz findet ihn, außer sie hat selbst ein Attribut dieses Namens. Eine Liste dort teilen sich alle Instanzen.'
		},
		modules: ['objects/class-vs-instance-vars'],
		docs: ['tutorial:class-instance-variables'],
		see: ['instance', 'alias']
	},
	{
		id: 'inheritance',
		term: { en: 'inheritance (subclass)', de: 'Vererbung (Unterklasse)' },
		definition: {
			en: "class Square(Rectangle): makes a subclass that has every method of its base class and can add or override methods. super().__init__(…) runs the base class's __init__. isinstance(obj, Rectangle) is True for a Square too.",
			de: 'class Square(Rectangle): erzeugt eine Unterklasse, die jede Methode ihrer Basisklasse hat und Methoden ergänzen oder überschreiben kann. super().__init__(…) führt das __init__ der Basisklasse aus. isinstance(obj, Rectangle) ist auch für ein Square True.'
		},
		modules: ['objects/inheritance-isinstance'],
		docs: ['tutorial:inheritance', 'super', 'isinstance'],
		see: ['class', 'exception-hierarchy']
	},
	{
		id: 'special-method',
		term: { en: 'special method (__repr__, __str__)', de: 'Spezialmethode (__repr__, __str__)' },
		definition: {
			en: 'A method with two underscores on each side that Python calls by itself: __init__ when an object is made, __repr__ for repr() and the REPL, __str__ for print() and str(). Without __str__, print uses __repr__.',
			de: 'Eine Methode mit zwei Unterstrichen auf jeder Seite, die Python von selbst aufruft: __init__, wenn ein Objekt entsteht, __repr__ für repr() und die REPL, __str__ für print() und str(). Ohne __str__ nimmt print __repr__.'
		},
		modules: ['objects/reading-library-objects'],
		docs: ['reference:special-methods', 'object.__repr__', 'object.__str__'],
		see: ['init', 'class']
	},
	{
		id: 'dict-comprehension',
		term: { en: 'dict and set comprehension', de: 'Dict- und Set-Comprehension' },
		definition: {
			en: 'A comprehension in curly braces. With key: value it builds a dict, {w: len(w) for w in words}; with one expression a set, {w[0] for w in words}. Empty {} is a dict, not a set.',
			de: 'Eine Comprehension in geschweiften Klammern. Mit Schlüssel: Wert baut sie ein Dictionary, {w: len(w) for w in words}; mit einem Ausdruck eine Menge, {w[0] for w in words}. Leeres {} ist ein Dictionary, keine Menge.'
		},
		modules: ['functional/comprehensions-deep'],
		docs: ['glossary:dictionary-comprehension', 'glossary:set-comprehension'],
		see: ['list-comprehension', 'dictionary', 'set']
	},
	{
		id: 'lambda',
		term: { en: 'lambda', de: 'lambda' },
		definition: {
			en: 'A small function without a name, written as one expression: lambda pair: pair[1]. It returns the value of the expression. It is used inline, for example as a key.',
			de: 'Eine kleine Funktion ohne Namen, als ein Ausdruck geschrieben: lambda pair: pair[1]. Sie gibt den Wert des Ausdrucks zurück. Man setzt sie direkt ein, etwa als key.'
		},
		modules: ['functional/lambda-and-key', 'functional/map-filter'],
		docs: ['tutorial:lambda', 'glossary:lambda'],
		see: ['function', 'key-function']
	},
	{
		id: 'key-function',
		term: { en: 'key function', de: 'Schlüsselfunktion (key)' },
		definition: {
			en: 'A function that sorted(), min() and max() call once per item; they compare the results instead of the items. sorted(words, key=len) sorts by length. Pass it without brackets.',
			de: 'Eine Funktion, die sorted(), min() und max() für jedes Element einmal aufrufen; sie vergleichen die Ergebnisse statt der Elemente. sorted(words, key=len) sortiert nach Länge. Übergib sie ohne Klammern.'
		},
		modules: ['functional/lambda-and-key', 'lists/sort-and-search'],
		docs: ['howto:sorting-key', 'glossary:key-function'],
		see: ['lambda']
	},
	{
		id: 'iterator',
		term: { en: 'iterator', de: 'Iterator' },
		definition: {
			en: 'An object that hands out one item at a time when next() asks; map(), filter() and generators are iterators. It is used up after one pass: a second list() of it gives [].',
			de: 'Ein Objekt, das ein Element nach dem anderen herausgibt, wenn next() danach fragt; map(), filter() und Generatoren sind Iteratoren. Nach einem Durchlauf ist es aufgebraucht: Ein zweites list() davon ergibt [].'
		},
		modules: ['functional/map-filter', 'functional/generators'],
		docs: ['glossary:iterator', 'types:iterator'],
		see: ['generator']
	},
	{
		id: 'closure',
		term: { en: 'closure', de: 'Closure' },
		definition: {
			en: 'An inner function together with the outer variables it uses. Python keeps those in cells, so they live on after the outer call ends; nonlocal lets the inner function assign to them.',
			de: 'Eine innere Funktion zusammen mit den äußeren Variablen, die sie benutzt. Python hält diese in Zellen, so leben sie weiter, wenn der äußere Aufruf endet; nonlocal erlaubt der inneren Funktion, ihnen etwas zuzuweisen.'
		},
		modules: ['functional/closures'],
		docs: ['glossary:closure-variable', 'reference:nonlocal'],
		see: ['scope', 'frame']
	},
	{
		id: 'generator',
		term: { en: 'generator', de: 'Generator' },
		definition: {
			en: 'What a function with yield returns when called; none of its lines have run yet. Each next() runs it to the next yield, hands out that value and pauses. At the end, next() raises StopIteration.',
			de: 'Was eine Funktion mit yield beim Aufruf zurückgibt; noch keine ihrer Zeilen ist gelaufen. Jedes next() lässt sie bis zum nächsten yield laufen, liefert diesen Wert und pausiert. Am Ende löst next() StopIteration aus.'
		},
		modules: ['functional/generators'],
		docs: ['glossary:generator', 'tutorial:generators'],
		see: ['iterator', 'generator-expression']
	},
	{
		id: 'generator-expression',
		term: { en: 'generator expression', de: 'Generatorausdruck' },
		definition: {
			en: 'A comprehension in round brackets, (n * n for n in nums): it builds no list but hands out the values one at a time. In a call the extra brackets can go: sum(n * n for n in nums).',
			de: 'Eine Comprehension in runden Klammern, (n * n for n in nums): Sie baut keine Liste, sondern liefert die Werte einzeln. In einem Aufruf können die zusätzlichen Klammern entfallen: sum(n * n for n in nums).'
		},
		modules: ['functional/generators', 'functional/comprehensions-deep'],
		docs: ['glossary:generator-expression', 'tutorial:generator-expressions'],
		see: ['generator', 'list-comprehension']
	},
	{
		id: 'raise',
		term: { en: 'raise', de: 'raise' },
		definition: {
			en: 'raise ValueError("age cannot be negative") creates an exception object with that message and ends the function at once. The exception then passes from caller to caller until an except catches it.',
			de: 'raise ValueError("age cannot be negative") erzeugt ein Exception-Objekt mit dieser Meldung und beendet die Funktion sofort. Die Exception geht dann von Aufrufer zu Aufrufer, bis ein except sie abfängt.'
		},
		modules: ['craft/raise-and-propagate'],
		docs: ['reference:raise', 'tutorial:raising'],
		see: ['exception-propagation', 'try-except', 'custom-exception']
	},
	{
		id: 'else-finally',
		term: { en: 'else and finally', de: 'else und finally' },
		definition: {
			en: 'Two more parts of a try statement: else runs only if the try block raised nothing, finally runs in every case, even after an exception nobody catches and after a return in the try block.',
			de: 'Zwei weitere Teile einer try-Anweisung: else läuft nur, wenn der try-Block nichts ausgelöst hat, finally läuft in jedem Fall, auch nach einer Exception, die niemand abfängt, und nach einem return im try-Block.'
		},
		modules: ['craft/else-finally-custom'],
		docs: ['reference:try', 'tutorial:cleanup'],
		see: ['try-except']
	},
	{
		id: 'custom-exception',
		term: { en: 'custom exception', de: 'eigene Exception' },
		definition: {
			en: 'A class of your own that inherits from Exception, such as class OutOfStockError(Exception). You raise it like any other, and except catches it by its name or by a base class.',
			de: 'Eine eigene Klasse, die von Exception erbt, etwa class OutOfStockError(Exception). Du löst sie aus wie jede andere, und except fängt sie über ihren Namen oder über eine Basisklasse.'
		},
		modules: ['craft/else-finally-custom'],
		docs: ['tutorial:user-exceptions', 'Exception'],
		see: ['exception-hierarchy', 'raise']
	},
	{
		id: 'main-guard',
		term: { en: 'if __name__ == "__main__":', de: 'if __name__ == "__main__":' },
		definition: {
			en: '__name__ is "__main__" in the file you run and the module\'s own name in a file that is imported. So the code under this line runs only when the file is started directly, not on import.',
			de: '__name__ ist "__main__" in der Datei, die du startest, und der eigene Name des Moduls in einer importierten Datei. Der Code unter dieser Zeile läuft also nur, wenn die Datei direkt gestartet wird, nicht beim Import.'
		},
		modules: ['craft/own-modules', 'craft/testing-and-debugging'],
		docs: ['lib:__main__', 'tutorial:modules-as-scripts'],
		see: ['module', 'import']
	},
	{
		id: 'package',
		term: { en: 'package', de: 'Paket' },
		definition: {
			en: 'A folder of modules with a file __init__.py in it. import shop.prices imports the module prices from the folder shop; __init__.py runs once, on the first import.',
			de: 'Ein Ordner mit Modulen und einer Datei __init__.py darin. import shop.prices importiert das Modul prices aus dem Ordner shop; __init__.py läuft einmal, beim ersten Import.'
		},
		modules: ['craft/packages-and-pip'],
		docs: ['tutorial:packages'],
		see: ['module', 'pip']
	},
	{
		id: 'pip',
		term: { en: 'pip and PyPI', de: 'pip und PyPI' },
		definition: {
			en: 'pip installs packages other people wrote from the Python Package Index (PyPI). You type python -m pip install requests in a terminal, not in Python code.',
			de: 'pip installiert Pakete, die andere geschrieben haben, aus dem Python Package Index (PyPI). Du tippst python -m pip install requests in ein Terminal, nicht in Python-Code.'
		},
		modules: ['craft/packages-and-pip', 'on-your-computer/venv-and-pip'],
		docs: ['installing', 'tutorial:venv'],
		see: ['package', 'virtual-environment', 'third-party-package']
	},
	{
		id: 'unit-test',
		term: { en: 'test (unittest)', de: 'Test (unittest)' },
		definition: {
			en: 'Code that calls a function with inputs whose answers you know and checks the results. With unittest, each test_ method of a TestCase class is one test, and assertEqual shows both values when they differ.',
			de: 'Code, der eine Funktion mit Eingaben aufruft, deren Antworten du kennst, und die Ergebnisse prüft. Mit unittest ist jede test_-Methode einer TestCase-Klasse ein Test, und assertEqual zeigt beide Werte, wenn sie sich unterscheiden.'
		},
		modules: ['craft/testing-and-debugging'],
		docs: ['lib:unittest', 'unittest.main'],
		see: ['assert', 'debugging']
	},
	{
		id: 'third-party-package',
		term: { en: 'third-party package', de: 'Paket von Dritten' },
		definition: {
			en: 'A package that is not part of the standard library, such as numpy, pandas or requests: other people write it, and you install it with python -m pip install numpy before you can import it.',
			de: 'Ein Paket, das nicht zur Standardbibliothek gehört, etwa numpy, pandas oder requests: Andere schreiben es, und du installierst es mit python -m pip install numpy, bevor du es importieren kannst.'
		},
		modules: ['ecosystem/numpy', 'ecosystem/choosing-a-tool'],
		docs: ['installing', 'glossary:package'],
		see: ['pip', 'package']
	},
	{
		id: 'array',
		term: { en: 'array (numpy)', de: 'Array (numpy)' },
		definition: {
			en: 'numpy’s row of values that all have one type. Arithmetic works on every value at once: np.array([1, 2, 3]) * 2 is [2 4 6], while the list [1, 2, 3] * 2 repeats the list.',
			de: 'numpys Reihe von Werten, die alle einen Typ haben. Rechnen wirkt auf jeden Wert auf einmal: np.array([1, 2, 3]) * 2 ist [2 4 6], während die Liste [1, 2, 3] * 2 die Liste wiederholt.'
		},
		modules: ['ecosystem/numpy'],
		see: ['mask', 'third-party-package']
	},
	{
		id: 'mask',
		term: { en: 'mask (boolean mask)', de: 'Maske (boolesche Maske)' },
		definition: {
			en: 'An array or Series of True and False that a comparison gives, one per value. In square brackets it keeps the values (or rows) where it is True: temps[temps > 20]. Combine conditions with & and |, not and/or.',
			de: 'Ein Array oder eine Series aus True und False, die ein Vergleich liefert, einer pro Wert. In eckigen Klammern behält sie die Werte (oder Zeilen), bei denen sie True ist: temps[temps > 20]. Bedingungen verbindest du mit & und |, nicht mit and/or.'
		},
		modules: ['ecosystem/numpy', 'ecosystem/pandas'],
		see: ['array', 'dataframe']
	},
	{
		id: 'dataframe',
		term: { en: 'DataFrame and Series (pandas)', de: 'DataFrame und Series (pandas)' },
		definition: {
			en: 'A DataFrame is pandas’ table: columns with names, rows labelled by an index. One column, such as sales["cups"], is a Series: values together with the index. pd.read_csv("file.csv") reads a CSV file into a DataFrame.',
			de: 'Ein DataFrame ist die Tabelle von pandas: Spalten mit Namen, Zeilen mit einem Index als Beschriftung. Eine Spalte, etwa sales["cups"], ist eine Series: Werte zusammen mit dem Index. pd.read_csv("file.csv") liest eine CSV-Datei in einen DataFrame.'
		},
		modules: ['ecosystem/pandas'],
		docs: ['lib:csv'],
		see: ['mask']
	},
	{
		id: 'chart',
		term: { en: 'chart (matplotlib)', de: 'Diagramm (matplotlib)' },
		definition: {
			en: 'A picture of numbers, drawn with matplotlib’s pyplot (import matplotlib.pyplot as plt): plt.plot(x, y) prepares a line through the points, plt.bar(names, heights) a bar chart, and plt.show() shows the picture. With a single list, plt.plot puts the values at the positions 0, 1, 2, ...',
			de: 'Ein Bild aus Zahlen, gezeichnet mit pyplot aus matplotlib (import matplotlib.pyplot as plt): plt.plot(x, y) bereitet eine Linie durch die Punkte vor, plt.bar(names, heights) ein Balkendiagramm, und plt.show() zeigt das Bild. Mit nur einer Liste setzt plt.plot die Werte an die Positionen 0, 1, 2, ...'
		},
		modules: ['ecosystem/matplotlib'],
		see: ['array']
	},
	{
		id: 'http-request',
		term: { en: 'HTTP request and API', de: 'HTTP-Anfrage und API' },
		definition: {
			en: 'A program asks a server at a URL for data, and the server sends a response: a status code (200 means OK, 404 not found) and a body, often JSON. An API is a service made for programs to ask. With requests: requests.get(url).',
			de: 'Ein Programm fragt einen Server unter einer URL nach Daten, und der Server schickt eine Antwort: einen Statuscode (200 heißt OK, 404 nicht gefunden) und einen Inhalt, oft JSON. Eine API ist ein Dienst, den Programme fragen können. Mit requests: requests.get(url).'
		},
		modules: ['ecosystem/requests'],
		docs: ['lib:urllib.request', 'json.loads'],
		see: ['json']
	},
	{
		id: 'model',
		term: { en: 'model (machine learning)', de: 'Modell (maschinelles Lernen)' },
		definition: {
			en: 'An object that learns a rule from examples, with model.fit(features, target), and then predicts the target for new examples with model.predict(...). In scikit-learn the features are a list with one inner list per example: [[1], [2], [3]].',
			de: 'Ein Objekt, das eine Regel aus Beispielen lernt, mit model.fit(features, target), und dann für neue Beispiele das Ziel vorhersagt, mit model.predict(...). In scikit-learn sind die Merkmale eine Liste mit einer inneren Liste pro Beispiel: [[1], [2], [3]].'
		},
		modules: ['ecosystem/scikit-learn', 'objects/reading-library-objects'],
		see: ['object']
	},
	{
		id: 'terminal',
		term: { en: 'terminal and PATH', de: 'Terminal und PATH' },
		definition: {
			en: 'A window where you type commands instead of clicking, such as python hello.py. The PATH is the list of folders the terminal searches for the program you name; if Python’s folder is not on it, python is an unknown command.',
			de: 'Ein Fenster, in das du Befehle tippst, statt zu klicken, etwa python hello.py. Der PATH ist die Liste der Ordner, in denen das Terminal das genannte Programm sucht; fehlt Pythons Ordner darin, ist python ein unbekannter Befehl.'
		},
		modules: ['on-your-computer/installing-python', 'on-your-computer/scripts-and-repl'],
		docs: ['using', 'using:cmdline'],
		see: ['script', 'command-line-argument']
	},
	{
		id: 'command-line-argument',
		term: { en: 'command line argument (sys.argv)', de: 'Kommandozeilenargument (sys.argv)' },
		definition: {
			en: 'A word typed after the script’s name. Python puts them into the list sys.argv, the script’s name first, all as strings: python greet.py Ada gives ["greet.py", "Ada"].',
			de: 'Ein Wort, das du hinter den Namen des Skripts tippst. Python legt sie in die Liste sys.argv, den Namen des Skripts zuerst, alle als Strings: python greet.py Ada ergibt ["greet.py", "Ada"].'
		},
		modules: ['on-your-computer/scripts-and-repl'],
		docs: ['sys.argv', 'using:cmdline'],
		see: ['terminal']
	},
	{
		id: 'editor',
		term: { en: 'code editor and IDE', de: 'Code-Editor und IDE' },
		definition: {
			en: 'A program for writing code: it colours the code, underlines mistakes and runs the file. An IDE (integrated development environment) adds more tools in one window, such as a debugger. Examples: VS Code with the Python extension, IDLE, PyCharm.',
			de: 'Ein Programm zum Schreiben von Code: Es färbt den Code ein, unterstreicht Fehler und führt die Datei aus. Eine IDE (integrierte Entwicklungsumgebung) bringt mehr Werkzeuge in einem Fenster mit, etwa einen Debugger. Beispiele: VS Code mit der Python-Erweiterung, IDLE, PyCharm.'
		},
		modules: ['on-your-computer/editors-vscode'],
		docs: ['using:editors', 'lib:idle'],
		see: ['breakpoint']
	},
	{
		id: 'breakpoint',
		term: { en: 'breakpoint and debugger', de: 'Haltepunkt und Debugger' },
		definition: {
			en: 'A debugger runs your program step by step and shows the variables. A breakpoint is a line where it stops before that line runs; from there you step over one line at a time or continue. In code, breakpoint() stops the same way in the text debugger pdb.',
			de: 'Ein Debugger führt dein Programm Schritt für Schritt aus und zeigt die Variablen. Ein Haltepunkt (Breakpoint) ist eine Zeile, an der er anhält, bevor sie läuft; von dort gehst du Zeile für Zeile weiter oder lässt das Programm weiterlaufen. Im Code hält breakpoint() genauso an, im Text-Debugger pdb.'
		},
		modules: ['on-your-computer/editors-vscode'],
		docs: ['breakpoint', 'lib:pdb'],
		see: ['debugging', 'editor']
	},
	{
		id: 'notebook',
		term: { en: 'notebook (Jupyter)', de: 'Notebook (Jupyter)' },
		definition: {
			en: 'A file (.ipynb) of code and text cells, with the output under each cell. The last expression of a cell is shown without print. Cells share their variables and run in the order you run them, not from top to bottom.',
			de: 'Eine Datei (.ipynb) aus Code- und Textzellen, mit der Ausgabe unter jeder Zelle. Der letzte Ausdruck einer Zelle wird ohne print angezeigt. Zellen teilen ihre Variablen und laufen in der Reihenfolge, in der du sie ausführst, nicht von oben nach unten.'
		},
		modules: ['on-your-computer/jupyter'],
		docs: ['tutorial:interactive'],
		see: ['kernel', 'repl']
	},
	{
		id: 'kernel',
		term: { en: 'kernel', de: 'Kernel' },
		definition: {
			en: 'The running Python behind a notebook. It keeps every variable the cells create until you restart it; "Restart Kernel and Run All Cells" empties it and runs every cell once, from top to bottom.',
			de: 'Das laufende Python hinter einem Notebook. Es behält jede Variable, die die Zellen anlegen, bis du es neu startest; "Restart Kernel and Run All Cells" leert es und führt jede Zelle einmal aus, von oben nach unten.'
		},
		modules: ['on-your-computer/jupyter'],
		see: ['notebook']
	},
	{
		id: 'virtual-environment',
		term: { en: 'virtual environment (venv)', de: 'virtuelle Umgebung (venv)' },
		definition: {
			en: 'A folder, usually .venv, with its own place for installed packages, so each project gets the versions it needs. Create it with python -m venv .venv, activate it, install with pip, and share requirements.txt instead of the folder.',
			de: 'Ein Ordner, meist .venv, mit einem eigenen Platz für installierte Pakete, damit jedes Projekt die Versionen bekommt, die es braucht. Du legst ihn mit python -m venv .venv an, aktivierst ihn, installierst mit pip und gibst requirements.txt weiter statt des Ordners.'
		},
		modules: ['on-your-computer/venv-and-pip', 'craft/packages-and-pip'],
		docs: ['tutorial:venv', 'lib:venv', 'glossary:virtual-environment'],
		see: ['pip']
	}
];

// Fail the build early if a term links a module or a see-also term that doesn't exist.
const ids = new Set(terms.map((x) => x.id));
for (const x of terms) {
	for (const m of x.modules) {
		const [chapter, slug] = m.split('/');
		if (!getModule(chapter, slug))
			throw new Error(`Glossary term "${x.id}" lists unknown module "${m}"`);
	}
	for (const s of x.see ?? []) {
		if (!ids.has(s)) throw new Error(`Glossary term "${x.id}" lists unknown see-also term "${s}"`);
		if (s === x.id) throw new Error(`Glossary term "${x.id}" lists itself as see-also`);
	}
}
