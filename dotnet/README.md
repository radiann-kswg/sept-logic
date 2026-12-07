# RadianN.SeptLogic

Seven-valued logic on the values 0..6 for plain C# / .NET: a chain logic on the order
0 < 1 < 2 < 3 < 4 < 5 < 6 (`Not`, `And`, `Or`, `Nand`, `Nor`, `Xor`, `Xnor`, `Implies`, the
Lukasiewicz, Goedel and Sugihara connectives, `Median`), the arithmetic of the field GF(7),
which exists because 7 is prime (`Add`, `Subtract`, `Negate`, `Multiply`, `Inverse`, `Divide`),
and the ring operations `Relation`, `Prevail` and `Succumb`.

What the seven values stand for is not fixed by the package; the operations are defined on the
numbers. The members of the enum `Sept` borrow seven virtues (`Humility`, `Liberality`,
`BrotherlyLove`, `Patience`, `Chastity`, `Abstinence`, `Diligence` = 0..6), one reading of the
values. `SeptTruth.False`, `Middle` and `True` (0, 3, 6) name the two ends and the middle of the
order; with only these three values the chain logic gives the tables of three-valued logic.
`FromBalanced` / `ToBalanced` convert to the digits -3..3 of balanced septenary. The `SeptTruth`
constants live outside the enum, so `ToString()` returns the names of the virtues; cast with
`(int)` to show the number.

```csharp
using RadianN.Logic;

Sept.BrotherlyLove.And(Sept.Abstinence);              // BrotherlyLove (2): the smaller one
Sept.BrotherlyLove.Not();                             // Chastity (4): 6 - x; 3 stays in place
Sept.Patience.ImpliesLukasiewicz(Sept.BrotherlyLove); // Abstinence (5): min(6, 6 - 3 + 2)
Sept.Abstinence.ImpliesSugihara(Sept.Chastity);       // Liberality (1): Not(a) And b when a is above b
Sept.Abstinence.Add(Sept.Chastity);                   // BrotherlyLove (2): 5 + 4 (mod 7)
Sept.Patience.Divide(Sept.BrotherlyLove);             // Abstinence (5): 2 * 5 = 10 = 3 (mod 7)
Sept.BrotherlyLove.Inverse();                         // Chastity (4): 2 * 4 = 8 = 1 (mod 7)
SeptLogic.FromBalanced(-3);                           // Humility (0): a digit of balanced septenary
Sept.Patience.ToBalanced();                           // 0: the middle value is the digit 0
Sept.Humility.Relation(Sept.Chastity);                // 4: steps from humility to chastity around the ring
Sept.Humility.Prevail(Sept.Chastity);                 // Humility: it prevails over what is 1, 2 or 4 steps ahead
Sept.Humility.Succumb(Sept.Patience);                 // Humility: 3, 5 or 6 steps ahead, the other one prevails
```

Dividing by 0 throws `DivideByZeroException`. A value outside 0..6 throws
`ArgumentOutOfRangeException`. Who prevails is a convention of this package (the Paley tournament
on seven points), not a claim about the virtues. Every table is in `docs/OPERATIONS.md` of the
repository.

Targets .NET Standard 2.0, so it works on .NET Framework 4.6.1+, .NET Core 2.0+ and .NET 5+.
The source file is shared with the Unity package (`unity/Runtime/SeptLogic.cs`).

MIT License — https://github.com/radiann-kswg/sept-logic
