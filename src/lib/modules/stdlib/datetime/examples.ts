// The Python the module shows and runs. `datetime.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	parts: String.raw`from datetime import date

day = date(2026, 12, 28)
print(day)
print(repr(day))
print(day.year, day.month, day.day)
print(day.weekday(), day.isoweekday())`,
	text: String.raw`from datetime import date

day = date.fromisoformat("2026-12-28")
print(day.strftime("%d.%m.%Y"))
print(day.isoformat())
print(day == date(2026, 12, 28))
print(f"Due on {day:%d.%m.%Y}")`,
	invalid: String.raw`from datetime import date

print(date(2028, 2, 29))
print(date(2027, 2, 29))`,
	clock: String.raw`from datetime import date, datetime

start = datetime(2026, 12, 28, 9, 30)
print(start)
print(start.hour, start.minute)
print(start.date() == date(2026, 12, 28))
print(start.strftime("%H:%M"))`,
	now: String.raw`from datetime import date, datetime

print(date.today())
print(datetime.now())`,
	predict: String.raw`from datetime import date, timedelta

a = date(2028, 3, 1)
b = date(2028, 2, 1)
print((a - b).days)
print(a - timedelta(days=1))
print(b > a)`
};
