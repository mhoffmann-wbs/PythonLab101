// The Python the module shows. `scripts-and-repl.test.ts` runs it in .venv and pins the output.
// hello and greet are the files the terminal examples run; argv is the runnable panel.

export default {
	hello: String.raw`print("Hello, world!")`,
	greet: String.raw`import sys

name = sys.argv[1]
print("Hello,", name)`,
	argv: String.raw`import sys

print(sys.argv)
print(len(sys.argv))`
};
