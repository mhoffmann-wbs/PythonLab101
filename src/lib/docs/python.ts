// Links to the official Python documentation (docs.python.org). Every module links the docs for what it
// teaches (CLAUDE.md); build the URLs here, never by hand. Names are typed, so a link to an unknown page
// is a type error. `scripts/check_doc_links.mjs` checks that every page and anchor exists (network).

/** The docs of the current Python 3 release, in English. */
export const PYTHON_DOCS = 'https://docs.python.org/3/';

type Kind = 'api' | 'guide';

/**
 * Doc pages by name: [path below PYTHON_DOCS (with #anchor), label, kind]. `api` labels are shown as
 * code (`print()`, `math`), `guide` labels as text. Name a built-in function by its name, a standard
 * library module as `lib:<module>` (the registry test requires one for every module a snippet imports),
 * tutorial and reference pages by their section. Add a name when a module teaches it.
 */
export const pythonDocs = {
	// Built-in functions
	print: ['library/functions.html#print', 'print()', 'api'],
	input: ['library/functions.html#input', 'input()', 'api'],
	type: ['library/functions.html#type', 'type()', 'api'],
	int: ['library/functions.html#int', 'int()', 'api'],
	float: ['library/functions.html#float', 'float()', 'api'],
	str: ['library/stdtypes.html#str', 'str()', 'api'],
	bool: ['library/functions.html#bool', 'bool()', 'api'],
	len: ['library/functions.html#len', 'len()', 'api'],
	id: ['library/functions.html#id', 'id()', 'api'],
	round: ['library/functions.html#round', 'round()', 'api'],
	abs: ['library/functions.html#abs', 'abs()', 'api'],
	divmod: ['library/functions.html#divmod', 'divmod()', 'api'],
	bin: ['library/functions.html#bin', 'bin()', 'api'],
	oct: ['library/functions.html#oct', 'oct()', 'api'],
	hex: ['library/functions.html#hex', 'hex()', 'api'],
	range: ['library/stdtypes.html#range', 'range()', 'api'],
	sum: ['library/functions.html#sum', 'sum()', 'api'],
	next: ['library/functions.html#next', 'next()', 'api'],
	max: ['library/functions.html#max', 'max()', 'api'],
	min: ['library/functions.html#min', 'min()', 'api'],
	help: ['library/functions.html#help', 'help()', 'api'],
	None: ['library/constants.html#None', 'None', 'api'],
	exceptions: ['library/exceptions.html', 'Built-in exceptions', 'guide'],
	RecursionError: ['library/exceptions.html#RecursionError', 'RecursionError', 'api'],
	StopIteration: ['library/exceptions.html#StopIteration', 'StopIteration', 'api'],
	UnboundLocalError: ['library/exceptions.html#UnboundLocalError', 'UnboundLocalError', 'api'],
	map: ['library/functions.html#map', 'map()', 'api'],
	filter: ['library/functions.html#filter', 'filter()', 'api'],
	iter: ['library/functions.html#iter', 'iter()', 'api'],
	any: ['library/functions.html#any', 'any()', 'api'],
	all: ['library/functions.html#all', 'all()', 'api'],
	callable: ['library/functions.html#callable', 'callable()', 'api'],
	'lib:itertools': ['library/itertools.html', 'itertools', 'api'],
	'itertools.islice': ['library/itertools.html#itertools.islice', 'itertools.islice()', 'api'],
	'itertools.count': ['library/itertools.html#itertools.count', 'itertools.count()', 'api'],
	list: ['library/stdtypes.html#list', 'list()', 'api'],
	sorted: ['library/functions.html#sorted', 'sorted()', 'api'],
	reversed: ['library/functions.html#reversed', 'reversed()', 'api'],
	enumerate: ['library/functions.html#enumerate', 'enumerate()', 'api'],
	zip: ['library/functions.html#zip', 'zip()', 'api'],
	IndexError: ['library/exceptions.html#IndexError', 'IndexError', 'api'],
	ValueError: ['library/exceptions.html#ValueError', 'ValueError', 'api'],
	'lib:copy': ['library/copy.html', 'copy', 'api'],
	ord: ['library/functions.html#ord', 'ord()', 'api'],
	chr: ['library/functions.html#chr', 'chr()', 'api'],
	repr: ['library/functions.html#repr', 'repr()', 'api'],
	format: ['library/functions.html#format', 'format()', 'api'],
	'str.upper': ['library/stdtypes.html#str.upper', 'str.upper()', 'api'],
	'str.lower': ['library/stdtypes.html#str.lower', 'str.lower()', 'api'],
	'str.strip': ['library/stdtypes.html#str.strip', 'str.strip()', 'api'],
	'str.replace': ['library/stdtypes.html#str.replace', 'str.replace()', 'api'],
	'str.find': ['library/stdtypes.html#str.find', 'str.find()', 'api'],
	'str.count': ['library/stdtypes.html#str.count', 'str.count()', 'api'],
	'str.split': ['library/stdtypes.html#str.split', 'str.split()', 'api'],
	'str.join': ['library/stdtypes.html#str.join', 'str.join()', 'api'],
	'str.startswith': ['library/stdtypes.html#str.startswith', 'str.startswith()', 'api'],
	'str.isdigit': ['library/stdtypes.html#str.isdigit', 'str.isdigit()', 'api'],
	'str.isalpha': ['library/stdtypes.html#str.isalpha', 'str.isalpha()', 'api'],
	'lib:format-spec': [
		'library/string.html#format-specification-mini-language',
		'Format specification mini-language',
		'guide'
	],
	tuple: ['library/stdtypes.html#tuple', 'tuple()', 'api'],
	set: ['library/stdtypes.html#set', 'set()', 'api'],
	dict: ['library/stdtypes.html#dict', 'dict()', 'api'],
	KeyError: ['library/exceptions.html#KeyError', 'KeyError', 'api'],
	TypeError: ['library/exceptions.html#TypeError', 'TypeError', 'api'],
	'lib:json': ['library/json.html', 'json', 'api'],
	'lib:math': ['library/math.html', 'math', 'api'],
	open: ['library/functions.html#open', 'open()', 'api'],
	FileNotFoundError: ['library/exceptions.html#FileNotFoundError', 'FileNotFoundError', 'api'],
	'lib:csv': ['library/csv.html', 'csv', 'api'],
	'csv.reader': ['library/csv.html#csv.reader', 'csv.reader()', 'api'],
	'csv.writer': ['library/csv.html#csv.writer', 'csv.writer()', 'api'],
	'csv.DictReader': ['library/csv.html#csv.DictReader', 'csv.DictReader', 'api'],
	'csv.DictWriter': ['library/csv.html#csv.DictWriter', 'csv.DictWriter', 'api'],
	'json.dumps': ['library/json.html#json.dumps', 'json.dumps()', 'api'],
	'json.loads': ['library/json.html#json.loads', 'json.loads()', 'api'],
	'json.dump': ['library/json.html#json.dump', 'json.dump()', 'api'],
	'json.load': ['library/json.html#json.load', 'json.load()', 'api'],
	'json.JSONDecodeError': ['library/json.html#json.JSONDecodeError', 'json.JSONDecodeError', 'api'],
	'lib:pathlib': ['library/pathlib.html', 'pathlib', 'api'],
	'pathlib.Path': ['library/pathlib.html#pathlib.Path', 'pathlib.Path', 'api'],
	'pathlib.Path.exists': ['library/pathlib.html#pathlib.Path.exists', 'Path.exists()', 'api'],
	'pathlib.Path.read_text': [
		'library/pathlib.html#pathlib.Path.read_text',
		'Path.read_text()',
		'api'
	],
	'pathlib.Path.write_text': [
		'library/pathlib.html#pathlib.Path.write_text',
		'Path.write_text()',
		'api'
	],
	'pathlib.Path.glob': ['library/pathlib.html#pathlib.Path.glob', 'Path.glob()', 'api'],
	'pathlib.Path.iterdir': ['library/pathlib.html#pathlib.Path.iterdir', 'Path.iterdir()', 'api'],
	'pathlib.Path.mkdir': ['library/pathlib.html#pathlib.Path.mkdir', 'Path.mkdir()', 'api'],
	'pathlib.PurePath.name': ['library/pathlib.html#pathlib.PurePath.name', 'PurePath.name', 'api'],
	'pathlib.PurePath.suffix': [
		'library/pathlib.html#pathlib.PurePath.suffix',
		'PurePath.suffix',
		'api'
	],
	'pathlib.PurePath.stem': ['library/pathlib.html#pathlib.PurePath.stem', 'PurePath.stem', 'api'],
	'lib:re': ['library/re.html', 're', 'api'],
	're.syntax': ['library/re.html#regular-expression-syntax', 'Regular expression syntax', 'guide'],
	're.search': ['library/re.html#re.search', 're.search()', 'api'],
	're.fullmatch': ['library/re.html#re.fullmatch', 're.fullmatch()', 'api'],
	're.findall': ['library/re.html#re.findall', 're.findall()', 'api'],
	're.sub': ['library/re.html#re.sub', 're.sub()', 'api'],
	're.Match.group': ['library/re.html#re.Match.group', 'Match.group()', 'api'],
	'lib:random': ['library/random.html', 'random', 'api'],
	'lib:datetime': ['library/datetime.html', 'datetime', 'api'],
	'lib:collections': ['library/collections.html', 'collections', 'api'],
	'lib:index': ['library/index.html', 'standard library index', 'guide'],
	'lib:unittest': ['library/unittest.html', 'unittest', 'api'],
	'unittest.TestCase': ['library/unittest.html#unittest.TestCase', 'unittest.TestCase', 'api'],
	'unittest.TestCase.assertEqual': [
		'library/unittest.html#unittest.TestCase.assertEqual',
		'TestCase.assertEqual()',
		'api'
	],
	'unittest.TestCase.assertRaises': [
		'library/unittest.html#unittest.TestCase.assertRaises',
		'TestCase.assertRaises()',
		'api'
	],
	'unittest.main': ['library/unittest.html#unittest.main', 'unittest.main()', 'api'],
	'lib:pdb': ['library/pdb.html', 'pdb', 'api'],
	breakpoint: ['library/functions.html#breakpoint', 'breakpoint()', 'api'],
	dir: ['library/functions.html#dir', 'dir()', 'api'],
	ModuleNotFoundError: [
		'library/exceptions.html#ModuleNotFoundError',
		'ModuleNotFoundError',
		'api'
	],
	AttributeError: ['library/exceptions.html#AttributeError', 'AttributeError', 'api'],
	ZeroDivisionError: ['library/exceptions.html#ZeroDivisionError', 'ZeroDivisionError', 'api'],
	NameError: ['library/exceptions.html#NameError', 'NameError', 'api'],
	SyntaxError: ['library/exceptions.html#SyntaxError', 'SyntaxError', 'api'],
	IndentationError: ['library/exceptions.html#IndentationError', 'IndentationError', 'api'],
	KeyboardInterrupt: ['library/exceptions.html#KeyboardInterrupt', 'KeyboardInterrupt', 'api'],
	AssertionError: ['library/exceptions.html#AssertionError', 'AssertionError', 'api'],
	LookupError: ['library/exceptions.html#LookupError', 'LookupError', 'api'],
	ArithmeticError: ['library/exceptions.html#ArithmeticError', 'ArithmeticError', 'api'],
	Exception: ['library/exceptions.html#Exception', 'Exception', 'api'],
	BaseException: ['library/exceptions.html#BaseException', 'BaseException', 'api'],
	'exceptions:hierarchy': [
		'library/exceptions.html#exception-hierarchy',
		'Exception hierarchy',
		'guide'
	],
	isinstance: ['library/functions.html#isinstance', 'isinstance()', 'api'],
	issubclass: ['library/functions.html#issubclass', 'issubclass()', 'api'],
	super: ['library/functions.html#super', 'super()', 'api'],
	getattr: ['library/functions.html#getattr', 'getattr()', 'api'],
	hasattr: ['library/functions.html#hasattr', 'hasattr()', 'api'],
	setattr: ['library/functions.html#setattr', 'setattr()', 'api'],
	vars: ['library/functions.html#vars', 'vars()', 'api'],
	object: ['library/functions.html#object', 'object', 'api'],
	'object.__init__': ['reference/datamodel.html#object.__init__', '__init__()', 'api'],
	'object.__repr__': ['reference/datamodel.html#object.__repr__', '__repr__()', 'api'],
	'object.__str__': ['reference/datamodel.html#object.__str__', '__str__()', 'api'],
	'object.__eq__': ['reference/datamodel.html#object.__eq__', '__eq__()', 'api'],
	'object.__dict__': ['reference/datamodel.html#object.__dict__', '__dict__', 'api'],
	'math.sqrt': ['library/math.html#math.sqrt', 'math.sqrt()', 'api'],
	'math.isclose': ['library/math.html#math.isclose', 'math.isclose()', 'api'],
	'random.seed': ['library/random.html#random.seed', 'random.seed()', 'api'],
	'random.choice': ['library/random.html#random.choice', 'random.choice()', 'api'],
	'random.randint': ['library/random.html#random.randint', 'random.randint()', 'api'],
	'datetime.date': ['library/datetime.html#date-objects', 'date objects', 'guide'],
	'datetime.timedelta': ['library/datetime.html#timedelta-objects', 'timedelta objects', 'guide'],
	'datetime.strftime': [
		'library/datetime.html#strftime-and-strptime-behavior',
		'strftime() and strptime() behavior',
		'guide'
	],
	'collections.Counter': ['library/collections.html#collections.Counter', 'Counter', 'api'],
	'collections.defaultdict': [
		'library/collections.html#collections.defaultdict',
		'defaultdict',
		'api'
	],
	'collections.namedtuple': [
		'library/collections.html#collections.namedtuple',
		'namedtuple()',
		'api'
	],
	// Built-in types
	'types:numeric': [
		'library/stdtypes.html#numeric-types-int-float-complex',
		'Numeric types',
		'guide'
	],
	'types:truth': ['library/stdtypes.html#truth-value-testing', 'Truth value testing', 'guide'],
	'types:comparisons': ['library/stdtypes.html#comparisons', 'Comparisons', 'guide'],
	'types:boolean-ops': [
		'library/stdtypes.html#boolean-operations-and-or-not',
		'Boolean operations',
		'guide'
	],
	'types:bitwise': [
		'library/stdtypes.html#bitwise-operations-on-integer-types',
		'Bitwise operations on integer types',
		'guide'
	],
	'types:str': [
		'library/stdtypes.html#text-sequence-type-str',
		'Text sequence type (str)',
		'guide'
	],
	'types:sequence': [
		'library/stdtypes.html#common-sequence-operations',
		'Common sequence operations',
		'guide'
	],
	'types:mutable-sequence': [
		'library/stdtypes.html#mutable-sequence-types',
		'Mutable sequence types',
		'guide'
	],
	'types:list': ['library/stdtypes.html#lists', 'Lists', 'guide'],
	'types:str-methods': ['library/stdtypes.html#string-methods', 'String methods', 'guide'],
	'howto:unicode': ['howto/unicode.html', 'Unicode HOWTO', 'guide'],
	'types:tuple': ['library/stdtypes.html#tuples', 'Tuples', 'guide'],
	'types:set': ['library/stdtypes.html#set-types-set-frozenset', 'Set types', 'guide'],
	'types:dict': ['library/stdtypes.html#typesmapping', 'Mapping types (dict)', 'guide'],
	'types:dict-views': [
		'library/stdtypes.html#dictionary-view-objects',
		'Dictionary view objects',
		'guide'
	],
	'howto:sorting': ['howto/sorting.html', 'Sorting techniques', 'guide'],
	'howto:sorting-key': ['howto/sorting.html#key-functions', 'Key functions', 'guide'],
	'howto:functional': ['howto/functional.html', 'Functional programming HOWTO', 'guide'],
	'howto:generators': [
		'howto/functional.html#generators',
		'Generators (functional HOWTO)',
		'guide'
	],
	'types:iterator': ['library/stdtypes.html#iterator-types', 'Iterator types', 'guide'],
	'types:generator': ['library/stdtypes.html#generator-types', 'Generator types', 'guide'],
	'tutorial:lambda': [
		'tutorial/controlflow.html#lambda-expressions',
		'Lambda expressions',
		'guide'
	],
	'tutorial:iterators': ['tutorial/classes.html#iterators', 'Iterators', 'guide'],
	'tutorial:generators': ['tutorial/classes.html#generators', 'Generators', 'guide'],
	'tutorial:generator-expressions': [
		'tutorial/classes.html#generator-expressions',
		'Generator expressions',
		'guide'
	],
	'reference:lambda': ['reference/expressions.html#lambda', 'Lambdas', 'guide'],
	'reference:comprehensions': [
		'reference/expressions.html#displays-for-lists-sets-and-dictionaries',
		'Displays for lists, sets and dictionaries',
		'guide'
	],
	'reference:dict-displays': [
		'reference/expressions.html#dictionary-displays',
		'Dictionary displays',
		'guide'
	],
	'reference:generator-expressions': [
		'reference/expressions.html#generator-expressions',
		'Generator expressions',
		'guide'
	],
	'reference:yield': [
		'reference/simple_stmts.html#yield-statements',
		'The yield statement',
		'guide'
	],
	'reference:yield-expressions': [
		'reference/expressions.html#yield-expressions',
		'Yield expressions',
		'guide'
	],
	'reference:name-resolution': [
		'reference/executionmodel.html#resolution-of-names',
		'Resolution of names',
		'guide'
	],
	// Tutorial
	'tutorial:lists': ['tutorial/introduction.html#lists', 'Lists', 'guide'],
	'tutorial:f-strings': [
		'tutorial/inputoutput.html#formatted-string-literals',
		'Formatted string literals',
		'guide'
	],
	'tutorial:output': [
		'tutorial/inputoutput.html#fancier-output-formatting',
		'Fancier output formatting',
		'guide'
	],
	'tutorial:more-on-lists': [
		'tutorial/datastructures.html#more-on-lists',
		'More on lists',
		'guide'
	],
	'tutorial:list-comprehensions': [
		'tutorial/datastructures.html#list-comprehensions',
		'List comprehensions',
		'guide'
	],
	'tutorial:nested-list-comprehensions': [
		'tutorial/datastructures.html#nested-list-comprehensions',
		'Nested list comprehensions',
		'guide'
	],
	'tutorial:del': ['tutorial/datastructures.html#the-del-statement', 'The del statement', 'guide'],
	'tutorial:tuples': [
		'tutorial/datastructures.html#tuples-and-sequences',
		'Tuples and sequences',
		'guide'
	],
	'tutorial:sets': ['tutorial/datastructures.html#sets', 'Sets', 'guide'],
	'tutorial:dictionaries': ['tutorial/datastructures.html#dictionaries', 'Dictionaries', 'guide'],
	'tutorial:modules': ['tutorial/modules.html', 'Modules', 'guide'],
	'tutorial:modules-as-scripts': [
		'tutorial/modules.html#executing-modules-as-scripts',
		'Executing modules as scripts',
		'guide'
	],
	'lib:__main__': ['library/__main__.html', '__main__', 'api'],
	'lib:statistics': ['library/statistics.html', 'statistics', 'api'],
	'statistics.mean': ['library/statistics.html#statistics.mean', 'statistics.mean()', 'api'],
	'lib:urllib.request': ['library/urllib.request.html', 'urllib.request', 'api'],
	'lib:sys': ['library/sys.html', 'sys', 'api'],
	'sys.argv': ['library/sys.html#sys.argv', 'sys.argv', 'api'],
	'sys.version': ['library/sys.html#sys.version', 'sys.version', 'api'],
	'sys.executable': ['library/sys.html#sys.executable', 'sys.executable', 'api'],
	'sys.prefix': ['library/sys.html#sys.prefix', 'sys.prefix', 'api'],
	'lib:venv': ['library/venv.html', 'venv', 'api'],
	'lib:idle': ['library/idle.html', 'IDLE', 'api'],
	using: ['using/index.html', 'Python setup and usage', 'guide'],
	'using:cmdline': ['using/cmdline.html', 'Command line and environment', 'guide'],
	'using:option-m': ['using/cmdline.html#cmdoption-m', 'The -m option', 'guide'],
	'using:windows': ['using/windows.html', 'Using Python on Windows', 'guide'],
	'using:mac': ['using/mac.html', 'Using Python on macOS', 'guide'],
	'using:unix': ['using/unix.html', 'Using Python on Unix platforms', 'guide'],
	'using:editors': ['using/editors.html', 'Editors and IDEs', 'guide'],
	'tutorial:whatnow': ['tutorial/whatnow.html', 'What now?', 'guide'],
	'glossary:package': ['glossary.html#term-package', 'package', 'guide'],
	'glossary:virtual-environment': [
		'glossary.html#term-virtual-environment',
		'virtual environment',
		'guide'
	],
	'tutorial:packages': ['tutorial/modules.html#packages', 'Packages', 'guide'],
	'tutorial:venv': ['tutorial/venv.html', 'Virtual environments and packages', 'guide'],
	installing: ['installing/index.html', 'Installing Python modules', 'guide'],
	'tutorial:files': [
		'tutorial/inputoutput.html#reading-and-writing-files',
		'Reading and writing files',
		'guide'
	],
	'tutorial:file-methods': [
		'tutorial/inputoutput.html#methods-of-file-objects',
		'Methods of file objects',
		'guide'
	],
	'tutorial:json': [
		'tutorial/inputoutput.html#saving-structured-data-with-json',
		'Saving structured data with json',
		'guide'
	],
	'howto:regex': ['howto/regex.html', 'Regular expression HOWTO', 'guide'],
	'tutorial:stdlib': ['tutorial/stdlib.html', 'Brief tour of the standard library', 'guide'],
	'tutorial:looping': [
		'tutorial/datastructures.html#looping-techniques',
		'Looping techniques',
		'guide'
	],
	'tutorial:interpreter': ['tutorial/interpreter.html', 'Using the Python interpreter', 'guide'],
	'tutorial:introduction': [
		'tutorial/introduction.html',
		'An informal introduction to Python',
		'guide'
	],
	'tutorial:numbers': [
		'tutorial/introduction.html#numbers',
		'Using Python as a calculator',
		'guide'
	],
	'tutorial:strings': ['tutorial/introduction.html#text', 'Text', 'guide'],
	'tutorial:errors': ['tutorial/errors.html', 'Errors and exceptions', 'guide'],
	'tutorial:appetite': ['tutorial/appetite.html', 'Whetting your appetite', 'guide'],
	'tutorial:interactive': [
		'tutorial/interpreter.html#interactive-mode',
		'Interactive mode',
		'guide'
	],
	'tutorial:syntax-errors': ['tutorial/errors.html#syntax-errors', 'Syntax errors', 'guide'],
	'tutorial:exceptions': ['tutorial/errors.html#exceptions', 'Exceptions', 'guide'],
	'tutorial:handling-exceptions': [
		'tutorial/errors.html#handling-exceptions',
		'Handling exceptions',
		'guide'
	],
	'tutorial:exception-chaining': [
		'tutorial/errors.html#exception-chaining',
		'Exception chaining',
		'guide'
	],
	'tutorial:cleanup': [
		'tutorial/errors.html#defining-clean-up-actions',
		'Defining clean-up actions',
		'guide'
	],
	'tutorial:user-exceptions': [
		'tutorial/errors.html#user-defined-exceptions',
		'User-defined exceptions',
		'guide'
	],
	'tutorial:raising': ['tutorial/errors.html#raising-exceptions', 'Raising exceptions', 'guide'],
	'tutorial:if': ['tutorial/controlflow.html#if-statements', 'if statements', 'guide'],
	'tutorial:for': ['tutorial/controlflow.html#for-statements', 'for statements', 'guide'],
	'tutorial:range': [
		'tutorial/controlflow.html#the-range-function',
		'The range() function',
		'guide'
	],
	'tutorial:break-continue': [
		'tutorial/controlflow.html#break-and-continue-statements',
		'break and continue statements',
		'guide'
	],
	'tutorial:loop-else': [
		'tutorial/controlflow.html#else-clauses-on-loops',
		'else clauses on loops',
		'guide'
	],
	'tutorial:pass': ['tutorial/controlflow.html#pass-statements', 'pass statements', 'guide'],
	'tutorial:functions': [
		'tutorial/controlflow.html#defining-functions',
		'Defining functions',
		'guide'
	],
	'tutorial:default-args': [
		'tutorial/controlflow.html#default-argument-values',
		'Default argument values',
		'guide'
	],
	'tutorial:keyword-args': [
		'tutorial/controlflow.html#keyword-arguments',
		'Keyword arguments',
		'guide'
	],
	'tutorial:arbitrary-args': [
		'tutorial/controlflow.html#arbitrary-argument-lists',
		'Arbitrary argument lists',
		'guide'
	],
	'tutorial:unpacking-args': [
		'tutorial/controlflow.html#unpacking-argument-lists',
		'Unpacking argument lists',
		'guide'
	],
	'tutorial:special-parameters': [
		'tutorial/controlflow.html#special-parameters',
		'Special parameters',
		'guide'
	],
	'tutorial:docstrings': [
		'tutorial/controlflow.html#documentation-strings',
		'Documentation strings',
		'guide'
	],
	'tutorial:scopes': [
		'tutorial/classes.html#python-scopes-and-namespaces',
		'Python scopes and namespaces',
		'guide'
	],
	// Language reference
	'reference:objects': [
		'reference/datamodel.html#objects-values-and-types',
		'Objects, values and types',
		'guide'
	],
	'reference:assignment': [
		'reference/simple_stmts.html#assignment-statements',
		'Assignment statements',
		'guide'
	],
	'reference:naming': [
		'reference/executionmodel.html#naming-and-binding',
		'Naming and binding',
		'guide'
	],
	'reference:identifiers': [
		'reference/lexical_analysis.html#identifiers',
		'Identifiers and keywords',
		'guide'
	],
	'reference:comments': ['reference/lexical_analysis.html#comments', 'Comments', 'guide'],
	'reference:literals': ['reference/lexical_analysis.html#literals', 'Literals', 'guide'],
	'reference:string-literals': [
		'reference/lexical_analysis.html#string-and-bytes-literals',
		'String literals',
		'guide'
	],
	'reference:f-strings': ['reference/lexical_analysis.html#f-strings', 'f-strings', 'guide'],
	'reference:numeric-literals': [
		'reference/lexical_analysis.html#numeric-literals',
		'Numeric literals',
		'guide'
	],
	'reference:integer-literals': [
		'reference/lexical_analysis.html#integer-literals',
		'Integer literals',
		'guide'
	],
	'reference:float-literals': [
		'reference/lexical_analysis.html#floating-point-literals',
		'Floating-point literals',
		'guide'
	],
	'reference:indentation': ['reference/lexical_analysis.html#indentation', 'Indentation', 'guide'],
	'reference:precedence': [
		'reference/expressions.html#operator-precedence',
		'Operator precedence',
		'guide'
	],
	'reference:arithmetic': [
		'reference/expressions.html#binary-arithmetic-operations',
		'Binary arithmetic operations',
		'guide'
	],
	'reference:power': [
		'reference/expressions.html#the-power-operator',
		'The power operator',
		'guide'
	],
	'reference:unary': [
		'reference/expressions.html#unary-arithmetic-and-bitwise-operations',
		'Unary arithmetic and bitwise operations',
		'guide'
	],
	'reference:shifting': [
		'reference/expressions.html#shifting-operations',
		'Shifting operations',
		'guide'
	],
	'reference:bitwise': [
		'reference/expressions.html#binary-bitwise-operations',
		'Binary bitwise operations',
		'guide'
	],
	'reference:comparisons': ['reference/expressions.html#comparisons', 'Comparisons', 'guide'],
	'reference:is': [
		'reference/expressions.html#identity-comparisons',
		'Identity comparisons',
		'guide'
	],
	'reference:boolean': [
		'reference/expressions.html#boolean-operations',
		'Boolean operations',
		'guide'
	],
	'reference:conditional': [
		'reference/expressions.html#conditional-expressions',
		'Conditional expressions',
		'guide'
	],
	'reference:subscriptions': ['reference/expressions.html#subscriptions', 'Subscriptions', 'guide'],
	'reference:slicings': ['reference/expressions.html#slicings', 'Slicings', 'guide'],
	'reference:raise': [
		'reference/simple_stmts.html#the-raise-statement',
		'The raise statement',
		'guide'
	],
	'reference:del': ['reference/simple_stmts.html#the-del-statement', 'The del statement', 'guide'],
	'reference:try': [
		'reference/compound_stmts.html#the-try-statement',
		'The try statement',
		'guide'
	],
	'reference:assert': [
		'reference/simple_stmts.html#the-assert-statement',
		'The assert statement',
		'guide'
	],
	'reference:with': [
		'reference/compound_stmts.html#the-with-statement',
		'The with statement',
		'guide'
	],
	'reference:import': [
		'reference/simple_stmts.html#the-import-statement',
		'The import statement',
		'guide'
	],
	'reference:membership': [
		'reference/expressions.html#membership-test-operations',
		'Membership test operations',
		'guide'
	],
	'reference:calls': ['reference/expressions.html#calls', 'Calls', 'guide'],
	'reference:augmented-assignment': [
		'reference/simple_stmts.html#augmented-assignment-statements',
		'Augmented assignment statements',
		'guide'
	],
	'reference:pass': [
		'reference/simple_stmts.html#the-pass-statement',
		'The pass statement',
		'guide'
	],
	'reference:return': [
		'reference/simple_stmts.html#the-return-statement',
		'The return statement',
		'guide'
	],
	'reference:break': [
		'reference/simple_stmts.html#the-break-statement',
		'The break statement',
		'guide'
	],
	'reference:continue': [
		'reference/simple_stmts.html#the-continue-statement',
		'The continue statement',
		'guide'
	],
	'reference:global': [
		'reference/simple_stmts.html#the-global-statement',
		'The global statement',
		'guide'
	],
	'reference:nonlocal': [
		'reference/simple_stmts.html#the-nonlocal-statement',
		'The nonlocal statement',
		'guide'
	],
	'reference:if': ['reference/compound_stmts.html#the-if-statement', 'The if statement', 'guide'],
	'reference:while': [
		'reference/compound_stmts.html#the-while-statement',
		'The while statement',
		'guide'
	],
	'reference:for': [
		'reference/compound_stmts.html#the-for-statement',
		'The for statement',
		'guide'
	],
	'reference:def': [
		'reference/compound_stmts.html#function-definitions',
		'Function definitions',
		'guide'
	],
	'reference:class': [
		'reference/compound_stmts.html#class-definitions',
		'Class definitions',
		'guide'
	],
	'reference:attribute-references': [
		'reference/expressions.html#attribute-references',
		'Attribute references',
		'guide'
	],
	'reference:special-methods': [
		'reference/datamodel.html#special-method-names',
		'Special method names',
		'guide'
	],
	'tutorial:classes': ['tutorial/classes.html', 'Classes', 'guide'],
	'tutorial:class-definition': [
		'tutorial/classes.html#class-definition-syntax',
		'Class definition syntax',
		'guide'
	],
	'tutorial:class-objects': ['tutorial/classes.html#class-objects', 'Class objects', 'guide'],
	'tutorial:instance-objects': [
		'tutorial/classes.html#instance-objects',
		'Instance objects',
		'guide'
	],
	'tutorial:method-objects': ['tutorial/classes.html#method-objects', 'Method objects', 'guide'],
	'tutorial:class-instance-variables': [
		'tutorial/classes.html#class-and-instance-variables',
		'Class and instance variables',
		'guide'
	],
	'tutorial:random-remarks': [
		'tutorial/classes.html#random-remarks',
		'Random remarks (about self)',
		'guide'
	],
	'tutorial:inheritance': ['tutorial/classes.html#inheritance', 'Inheritance', 'guide'],
	// Glossary
	glossary: ['glossary.html', 'Glossary', 'guide'],
	'glossary:interpreted': ['glossary.html#term-interpreted', 'interpreted', 'guide'],
	'glossary:repl': ['glossary.html#term-REPL', 'REPL', 'guide'],
	'glossary:mutable': ['glossary.html#term-mutable', 'mutable', 'guide'],
	'glossary:immutable': ['glossary.html#term-immutable', 'immutable', 'guide'],
	'glossary:hashable': ['glossary.html#term-hashable', 'hashable', 'guide'],
	'glossary:dictionary': ['glossary.html#term-dictionary', 'dictionary', 'guide'],
	'glossary:module': ['glossary.html#term-module', 'module', 'guide'],
	'glossary:eafp': ['glossary.html#term-EAFP', 'EAFP', 'guide'],
	'glossary:lbyl': ['glossary.html#term-LBYL', 'LBYL', 'guide'],
	'glossary:f-string': ['glossary.html#term-f-string', 'f-string', 'guide'],
	'glossary:file-object': ['glossary.html#term-file-object', 'file object', 'guide'],
	'glossary:namespace': ['glossary.html#term-namespace', 'namespace', 'guide'],
	'glossary:sequence': ['glossary.html#term-sequence', 'sequence', 'guide'],
	'glossary:list-comprehension': [
		'glossary.html#term-list-comprehension',
		'list comprehension',
		'guide'
	],
	'glossary:parameter': ['glossary.html#term-parameter', 'parameter', 'guide'],
	'glossary:argument': ['glossary.html#term-argument', 'argument', 'guide'],
	'glossary:object': ['glossary.html#term-object', 'object', 'guide'],
	'glossary:class': ['glossary.html#term-class', 'class', 'guide'],
	'glossary:method': ['glossary.html#term-method', 'method', 'guide'],
	'glossary:attribute': ['glossary.html#term-attribute', 'attribute', 'guide'],
	'glossary:lambda': ['glossary.html#term-lambda', 'lambda', 'guide'],
	'glossary:key-function': ['glossary.html#term-key-function', 'key function', 'guide'],
	'glossary:iterable': ['glossary.html#term-iterable', 'iterable', 'guide'],
	'glossary:iterator': ['glossary.html#term-iterator', 'iterator', 'guide'],
	'glossary:generator': ['glossary.html#term-generator', 'generator', 'guide'],
	'glossary:generator-iterator': [
		'glossary.html#term-generator-iterator',
		'generator iterator',
		'guide'
	],
	'glossary:generator-expression': [
		'glossary.html#term-generator-expression',
		'generator expression',
		'guide'
	],
	'glossary:nested-scope': ['glossary.html#term-nested-scope', 'nested scope', 'guide'],
	'glossary:closure-variable': ['glossary.html#term-closure-variable', 'closure variable', 'guide'],
	'glossary:dictionary-comprehension': [
		'glossary.html#term-dictionary-comprehension',
		'dictionary comprehension',
		'guide'
	],
	'glossary:set-comprehension': [
		'glossary.html#term-set-comprehension',
		'set comprehension',
		'guide'
	]
} as const satisfies Record<string, readonly [string, string, Kind]>;

export type PythonDoc = keyof typeof pythonDocs;

/** A module's doc links (`meta.ts` → `docs`), shown in the "Python documentation" box. */
export type DocRef = PythonDoc;

export function docHref(doc: PythonDoc): string {
	return PYTHON_DOCS + pythonDocs[doc][0];
}

export function docLabel(doc: PythonDoc): string {
	return pythonDocs[doc][1];
}

export function isApi(doc: PythonDoc): boolean {
	return pythonDocs[doc][2] === 'api';
}

/** Standard library modules a snippet imports (`import math`, `from pathlib import Path`). */
export function importedModules(code: string): string[] {
	const found = new Set<string>();
	const clean = code.replace(/#.*$/gm, '');
	for (const m of clean.matchAll(
		/^\s*import\s+([\w.]+(?:\s+as\s+\w+)?(?:\s*,\s*[\w.]+(?:\s+as\s+\w+)?)*)/gm
	))
		for (const part of m[1].split(',')) found.add(part.trim().split(/\s+/)[0].split('.')[0]);
	for (const m of clean.matchAll(/^\s*from\s+([\w.]+)\s+import\b/gm)) found.add(m[1].split('.')[0]);
	return [...found].sort();
}
