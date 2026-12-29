// The Python the module shows and runs. `classes-init.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	account: String.raw`class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount


ada = Account("Ada", 50)
bob = Account("Bob", 10)
ada.deposit(20)
bob.deposit(5)
print(ada.balance, bob.balance)`,
	inspect: String.raw`class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount


ada = Account("Ada", 50)
print(type(ada))
print(ada)
print(ada.owner)
Account.deposit(ada, 5)
ada.deposit(5)
print(ada.balance)`,
	predict: String.raw`class Counter:
    def __init__(self):
        self.steps = 0

    def step(self):
        self.steps += 1


morning = Counter()
evening = Counter()
morning.step()
morning.step()
evening.step()
print(morning.steps, evening.steps)`
};
