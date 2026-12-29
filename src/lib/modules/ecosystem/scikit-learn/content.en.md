<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

A friend asks how many points they will get if they study five hours for a test. You have no formula, but
you know what four earlier students got for one, two, three and four hours. You look at the numbers,
notice the pattern and guess. **Machine learning** is that, done by a program: it looks at examples and
works out a rule by itself, and then it uses the rule for new cases. **scikit-learn** (written
`sklearn` in code) is the Python package that offers many ready-made ways to do this.

scikit-learn is not part of the standard library. It is a **third-party package**: other people write it,
and you install it from PyPI with `python -m pip install scikit-learn` in a terminal. The Python panels
on this page have it already: the first run downloads it, which takes a few seconds. Its own
documentation is at scikit-learn.org.

A few words you will meet again and again:

- A **model** is the object that holds the rule it has learnt.
- **Training** (in code: **fit**) is the step where the model looks at the examples and learns.
- The **features** are what you know about each example (hours studied). The **target** is what you want
  to predict (points).
- To **predict** is to ask the trained model for the target of a new example.

## Fit and predict

<PythonPanel code={examples.fit} />

- `from sklearn.linear_model import LinearRegression` takes one model from the package. A linear
  regression looks for a straight line through the examples.
- `hours = [[1], [2], [3], [4]]` is a list of lists, and the double brackets matter. **One inner list is
  one example (a row), and each value in it is one feature (a column).** Here every example has a single
  feature, but scikit-learn always wants the table shape, so each hour sits in its own brackets.
- `points = [50, 60, 70, 80]` is the target, one value per example, in the same order.
- `model = LinearRegression()` makes a model that has learnt nothing yet. `print(model)` shows
  `LinearRegression()`: the repr names the class, with no settings in the brackets. It is an
  object (see <DocLink doc="glossary:object" />) like the ones in the chapter on reading library objects.
- `model.fit(hours, points)` is the training: the features first, then the target.
- `model.predict([[5]])` asks about one new example with 5 hours, again with double brackets. The answer
  is an array with one value per example. `prediction[0]` takes the first, and `round(float(...), 2)`
  makes it a plain number with two decimals: `90.0` points.

Fit and predict are <DocLink doc="glossary:method" />s that every scikit-learn model has. If you learn them
for one model, you know how to use all of them.

## The rule it found

A trained model keeps what it learnt in attributes with a trailing underscore:

<PythonPanel code={examples.rule} />

`model.coef_` holds one number per feature: `10.0` more points for every extra hour. `model.intercept_` is
where the line starts at zero hours: `40.0`. So the rule is: points = 40 + 10 · hours. For 5 hours that is
`90.0`, the same as `predict` said. The model has found a rule that you could have found by hand. With
hundreds of examples and many features, you could not, and that is where scikit-learn helps.

<Predict code={examples.predict} output={'140.0\n'}>

The model is trained on the same four examples. What does it predict for 10 hours?

</Predict>

<TryThis>

- Ask for several new examples at once: `model.predict([[0], [5], [6]])` has one inner list per example.
  Loop over the answers and round each. They are `40.0`, `90.0` and `100.0`.
- scikit-learn has many other models with the same `fit` and `predict`. In the panel with the loop,
  replace the first line by `from sklearn.tree import DecisionTreeRegressor` and `LinearRegression()` by
  `DecisionTreeRegressor()`. A **decision tree** learns rules like "more than 3.5 hours: 80 points", so it
  never predicts beyond the examples it saw: now the answers are `50.0`, `80.0` and `80.0`.

</TryThis>

## Common mistakes

- **A flat list for the features.** `model.fit([1, 2, 3], [1, 2, 3])` stops with
  `ValueError: Expected 2D array, got 1D array instead:`. The features need one inner list per example:
  `[[1], [2], [3]]`.
- **Predicting before fitting.** `LinearRegression().predict([[5]])` stops with
  `sklearn.exceptions.NotFittedError: This LinearRegression instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`
- **Trusting a prediction blindly.** A model only knows the examples it saw. Four students who studied one
  to four hours say little about someone who studies 100 hours: the line predicts `1040.0` points, far more than any
  test has.
  The further a new case is from the examples, the less you should believe the answer.
- **Mixing up features and target.** `fit(features, target)`: the first argument is what you know, the
  second is what you want to predict.

**Takeaway:** machine learning means a model learns a rule from examples and then predicts new cases. In
scikit-learn you make a model, call `model.fit(features, target)` with one inner list per example, and ask
`model.predict(new_features)`. The same two methods work for every model in the package.
