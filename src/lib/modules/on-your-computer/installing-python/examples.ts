// The Python the module shows. `installing-python.test.ts` runs it in .venv and pins the output.

export default {
	version: String.raw`import sys

print(sys.version_info[:2])`,
	hello: String.raw`print("Hello, world!")`
};
