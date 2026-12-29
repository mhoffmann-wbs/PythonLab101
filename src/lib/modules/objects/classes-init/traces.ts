// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs objects/classes-init`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A class statement is one step; each call of Account makes a new object that __init__ sets up.
	account: {
		code: String.raw`class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount


ada = Account("Ada", 50)
bob = Account("Bob", 10)
ada.deposit(20)
bob.deposit(5)
print(ada.balance, bob.balance)`
	}
} satisfies Record<string, TraceSpec>;
