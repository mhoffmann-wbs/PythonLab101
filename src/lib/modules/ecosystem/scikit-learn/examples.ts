// The Python the module shows and runs. `scikit-learn.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	fit: String.raw`from sklearn.linear_model import LinearRegression

hours = [[1], [2], [3], [4]]
points = [50, 60, 70, 80]

model = LinearRegression()
model.fit(hours, points)
print(model)
prediction = model.predict([[5]])
print(round(float(prediction[0]), 2))`,
	rule: String.raw`from sklearn.linear_model import LinearRegression

hours = [[1], [2], [3], [4]]
points = [50, 60, 70, 80]

model = LinearRegression()
model.fit(hours, points)
print(round(float(model.coef_[0]), 2))
print(round(float(model.intercept_), 2))`,
	predict: String.raw`from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit([[1], [2], [3], [4]], [50, 60, 70, 80])
print(round(float(model.predict([[10]])[0]), 2))`,
	two: String.raw`from sklearn.linear_model import LinearRegression

hours = [[1], [2], [3], [4]]
points = [50, 60, 70, 80]

model = LinearRegression()
model.fit(hours, points)
for answer in model.predict([[0], [5], [6]]):
    print(round(float(answer), 2))`
};
