# RadianN.SeptLogic

Seven-valued logic on the values 0..6 for plain C# / .NET: a chain logic on the order
0 < 1 < 2 < 3 < 4 < 5 < 6 (`Not`, `And`, `Or`, `Nand`, `Nor`, `Xor`, `Xnor`, `Implies`, the
Lukasiewicz, Goedel and Sugihara connectives, `Median`) and the arithmetic of the field GF(7),
which exists because 7 is prime (`Add`, `Subtract`, `Negate`, `Multiply`, `Inverse`, `Divide`).

What the seven values stand for is not fixed by the package. The enum `Sept` is named after the
numbers (`Zero` .. `Six`). `SeptTruth.False`, `Middle` and `True` (0, 3, 6) name the two ends and
the middle of the order; with only these three values the chain logic gives the tables of
three-valued logic. `FromBalanced` / `ToBalanced` convert to the digits -3..3 of balanced
septenary. The `SeptTruth` constants live outside the enum, so `ToString()` returns the number names.

```csharp
using RadianN.Logic;

Sept.Two.And(Sept.Five);                 // Two: the smaller one
Sept.Two.Not();                          // Four: 6 - x; Three stays in place
Sept.Three.ImpliesLukasiewicz(Sept.Two); // Five: min(6, 6 - 3 + 2)
Sept.Five.ImpliesSugihara(Sept.Four);    // One: Not(a) And b when a is above b
Sept.Five.Add(Sept.Four);                // Two: 5 + 4 (mod 7)
Sept.Three.Divide(Sept.Two);             // Five: 2 * 5 = 10 = 3 (mod 7)
Sept.Two.Inverse();                      // Four: 2 * 4 = 8 = 1 (mod 7)
SeptLogic.FromBalanced(-3);              // Zero: a digit of balanced septenary
Sept.Three.ToBalanced();                 // 0: the middle value is the digit 0
```

Dividing by `Zero` throws `DivideByZeroException`. A value outside 0..6 throws
`ArgumentOutOfRangeException`. Every table is in `docs/OPERATIONS.md` of the repository.

Targets .NET Standard 2.0, so it works on .NET Framework 4.6.1+, .NET Core 2.0+ and .NET 5+.
The source file is shared with the Unity package (`unity/Runtime/SeptLogic.cs`).

MIT License — https://github.com/radiann-kswg/sept-logic
