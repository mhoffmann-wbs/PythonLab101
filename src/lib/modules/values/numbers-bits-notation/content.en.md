<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

A computer stores every number as a row of **bits**, digits that are `0` or `1`. This module shows
other ways to write a number in code, and the operators that work on those bits directly.

## Other ways to write a whole number

In daily life you write numbers in the **decimal** system, with ten digits. A **prefix** in front of
the digits tells Python to read another **base**:

| Prefix | System                | Digits       | Example | Value |
| ------ | --------------------- | ------------ | ------- | ----- |
| none   | decimal (base 10)     | `0`-`9`      | `31`    | `31`  |
| `0b`   | binary (base 2)       | `0`, `1`     | `0b101` | `5`   |
| `0o`   | octal (base 8)        | `0`-`7`      | `0o17`  | `15`  |
| `0x`   | hexadecimal (base 16) | `0`-`9`, a-f | `0x1F`  | `31`  |

These are all plain `int` values: `print(0b101)` shows `5`. Hexadecimal, **hex** for short, needs
six more digits, so it uses the letters `a` to `f` for ten to fifteen; upper and lower case are the
same (`0xff` and `0xFF`). The reference describes the literals
under <DocLink doc="reference:integer-literals" />.

The functions <DocLink doc="bin" />, <DocLink doc="oct" /> and <DocLink doc="hex" /> go the other
way and give a number as text in that system: `bin(5)` is `'0b101'`, `oct(15)` is `'0o17'` and
`hex(255)` is `'0xff'`. Hex is popular because one hex digit is exactly four bits: colours on web
pages are written as three hex numbers for red, green and blue, such as `#FF8000` for orange, and
`0xFF8000` is the same number in Python.

For long numbers, put underscores between the digits: `1_000_000` is `1000000`. Python ignores
them; they are only for the reader. A decimal number can't start with a zero: `07` is a
`SyntaxError`.

## Floats in scientific notation

Very large or very small floats are written as a number times a power of ten, with an `e` for "times
ten to the power of": `1.5e3` is `1.5 * 10 ** 3`, so `1500.0`, and `1e-4` is `0.0001`. The result
is always a float. For very large and very small values `print` uses this notation, too: `1e16`
prints as `1e+16`, and `1e-5` as `1e-05`. The `+` and the two-digit exponent are just how Python
writes them.

## Bitwise operators

Bitwise operators work on the bits of whole numbers, position by position. Take `12` (`0b1100`)
and `10` (`0b1010`):

| Operator            | Meaning                            | Example                   | Binary result | Result |
| ------------------- | ---------------------------------- | ------------------------- | ------------- | ------ |
| `&`                 | and: a bit is 1 if both are 1      | `12 & 10`                 | `0b1000`      | `8`    |
| <code>&#124;</code> | or: a bit is 1 if either is 1      | <code>12 &#124; 10</code> | `0b1110`      | `14`   |
| `^`                 | xor: a bit is 1 if they differ     | `12 ^ 10`                 | `0b110`       | `6`    |
| `<<`                | shift the bits left, fill with 0   | `12 << 1`                 | `0b11000`     | `24`   |
| `>>`                | shift the bits right, drop the end | `12 >> 2`                 | `0b11`        | `3`    |
| `~`                 | flip every bit                     | `~12`                     | (negative)    | `-13`  |

A shift to the left by one doubles a number, a shift to the right by one halves it (rounded down).
`~x` is always `-x - 1`: `~5` is `-6`. They are described
under <DocLink doc="reference:bitwise" />, <DocLink doc="reference:shifting" /> and <DocLink doc="types:bitwise" />.

A common use is a set of **flags**: one bit per yes/no setting. The example stores file
permissions. Each permission is one bit, `|` switches permissions on in one number, `&` tests a
bit, and `^` toggles it:

<PythonPanel code={examples.flags} />

`6 0b110`: the number `6` holds the read and write bits. `permissions & write` is `2`, the
`write` bit itself, so it is switched on; `permissions & execute` is `0`, so it isn't. Any result
other than `0` means "set". `permissions ^ write` toggles the write bit off and leaves `4`.

You can take a colour apart the same way. For `0xFF8000`, `>> 16` leaves the red part, `255`;
`(0xFF8000 >> 8) & 0xFF` leaves green, `128`; `0xFF8000 & 0xFF` leaves blue, `0`. The mask `0xFF`
keeps only the lowest eight bits.

<Predict code={examples.predict} output={'2\n7\n5\n'}>

`6` is `0b110` and `3` is `0b011`. Work out each line bit by bit. What do they print?

</Predict>

<TryThis>

- Change the permissions to `read | write | execute`. They are now `7 0b111`.
- Add `print(0xFF, 0b1111_1111, 0o377)`. All three are `255`.
- Add `print(1e16)`, then `print(1e15)`. The first prints `1e+16`, the second
  `1000000000000000.0`.
- Add `print(int("ff", 16))` and `print(int("101", 2))`: `int()` reads text in a given base and
  gives `255` and `5`.

</TryThis>

## Common mistakes

- **Mixing up `&` with a word.** `&`, `|` and `^` work on the bits of numbers: `6 | 3` is `7`, not
  "6 or 3". The words `and` and `or` come back with decisions.
- **`^` is not "to the power of".** `2 ^ 3` is `1` (`0b010` xor `0b011` is `0b001`). The power is
  `2 ** 3`, which is `8`.
- **Leading zeros.** `07` stops with
  `SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers`.
  Write `7`, or `0o7` if you mean octal.
- **Reading the result of `bin()` as a number.** `bin(5)` is the text `'0b101'`; it is a `str`.

**Takeaway:** `0b`, `0o` and `0x` write whole numbers in binary, octal and hex, `_` groups digits,
and `1.5e3` is a float in scientific notation. `&`, `|`, `^`, `<<`, `>>` and `~` work on the bits;
`~x` is `-x - 1`.
