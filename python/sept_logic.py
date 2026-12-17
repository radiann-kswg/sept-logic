"""7 値論理と剰余演算。演算表は docs/OPERATIONS.md を参照。"""

import builtins as _builtins

FALSE, MIDDLE, TRUE = 0, 3, 6
HUMILITY, LIBERALITY, BROTHERLY_LOVE, PATIENCE, CHASTITY, ABSTINENCE, DILIGENCE = range(7)


def _value(x, low=0, high=6):
    if type(x) is not int:
        raise TypeError("expected an integer")
    if not low <= x <= high:
        raise ValueError(f"expected {low}..{high}")
    return x


def min(a, b):
    return _builtins.min(_value(a), _value(b))


def max(a, b):
    return _builtins.max(_value(a), _value(b))


def not_(x):
    return 6 - _value(x)


mirror = not_
and_ = min
or_ = max


def xor(a, b):
    return max(min(a, not_(b)), min(not_(a), b))


def nand(a, b):
    return not_(and_(a, b))


def nor(a, b):
    return not_(or_(a, b))


def xnor(a, b):
    return not_(xor(a, b))


def implies(a, b):
    return or_(not_(a), b)


def implies_lukasiewicz(a, b):
    return _builtins.min(6, 6 - _value(a) + _value(b))


def and_lukasiewicz(a, b):
    return _builtins.max(0, _value(a) + _value(b) - 6)


def or_lukasiewicz(a, b):
    return _builtins.min(6, _value(a) + _value(b))


def implies_godel(a, b):
    return 6 if _value(a) <= _value(b) else b


def implies_sugihara(a, b):
    op = max if _value(a) <= _value(b) else min
    return op(not_(a), b)


def median(a, b, c):
    return sorted((a, b, c), key=_value)[1]


def add(a, b):
    return (_value(a) + _value(b)) % 7


def subtract(a, b):
    return (_value(a) - _value(b)) % 7


def negate(x):
    return -_value(x) % 7


def multiply(a, b):
    return (_value(a) * _value(b)) % 7


def inverse(x):
    if _value(x) == 0:
        raise ZeroDivisionError("0 has no inverse")
    return pow(x, -1, 7)


def divide(a, b):
    return _value(a) * inverse(b) % 7


def relation(a, b):
    return subtract(b, a)


def from_balanced(d):
    return _value(d, -3, 3) + 3


def to_balanced(x):
    return _value(x) - 3


def prevail(a, b):
    return a if relation(a, b) in (0, 1, 2, 4) else b


def succumb(a, b):
    return b if relation(a, b) in (0, 1, 2, 4) else a
