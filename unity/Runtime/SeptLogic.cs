namespace RadianN.Logic
{
    /// <summary>
    /// The seven values 0..6 of the logic. The member names borrow seven virtues, one example reading of
    /// the values (used by Relation, Prevail and Succumb); the operations are defined on the numbers.
    /// </summary>
    public enum Sept
    {
        Humility = 0,
        Liberality = 1,
        BrotherlyLove = 2,
        Patience = 3,
        Chastity = 4,
        Abstinence = 5,
        Diligence = 6
    }

    /// <summary>
    /// Names of the two ends and the middle of the order. With only these three values the chain logic
    /// gives the tables of three-valued logic (false, middle, true). One example reading; kept out of
    /// the enum so that Sept.ToString() still gives the names of the virtues.
    /// </summary>
    public static class SeptTruth
    {
        public const Sept False = (Sept)0;
        public const Sept Middle = (Sept)3;
        public const Sept True = (Sept)6;
    }

    public static class SeptLogic
    {
        private static int Check(Sept value, string name)
        {
            int x = (int)value;
            if (x < 0 || x > 6) throw new System.ArgumentOutOfRangeException(name);
            return x;
        }

        // Chain logic: the numeric order 0 < 1 < 2 < 3 < 4 < 5 < 6 read as degrees from false to true.
        // Tables: docs/OPERATIONS.md.

        /// <summary>Reflection of the order (6 - X): swaps 0 with 6, 1 with 5 and 2 with 4. Three stays in place.</summary>
        public static Sept Mirror(this Sept value) { return (Sept)(6 - Check(value, "value")); }
        /// <summary>Smaller by the numeric order 0..6.</summary>
        public static Sept Min(this Sept left, Sept right)
        {
            return (Sept)System.Math.Min(Check(left, "left"), Check(right, "right"));
        }
        /// <summary>Larger by the numeric order 0..6.</summary>
        public static Sept Max(this Sept left, Sept right)
        {
            return (Sept)System.Math.Max(Check(left, "left"), Check(right, "right"));
        }
        /// <summary>Same as Mirror: negation on the numeric order.</summary>
        public static Sept Not(this Sept value) { return value.Mirror(); }
        /// <summary>Same as Min: conjunction on the numeric order.</summary>
        public static Sept And(this Sept left, Sept right) { return left.Min(right); }
        /// <summary>Same as Max: disjunction on the numeric order.</summary>
        public static Sept Or(this Sept left, Sept right) { return left.Max(right); }
        public static Sept Nand(this Sept left, Sept right) { return left.Min(right).Mirror(); }
        public static Sept Nor(this Sept left, Sept right) { return left.Max(right).Mirror(); }
        public static Sept Xor(this Sept left, Sept right)
        {
            return left.Min(right.Mirror()).Max(left.Mirror().Min(right));
        }
        public static Sept Xnor(this Sept left, Sept right) { return left.Xor(right).Mirror(); }
        /// <summary>Kleene (material) implication: Not(left) Or right.</summary>
        public static Sept Implies(this Sept left, Sept right) { return left.Mirror().Max(right); }
        /// <summary>Lukasiewicz implication: min(6, 6 - left + right).</summary>
        public static Sept ImpliesLukasiewicz(this Sept left, Sept right)
        {
            return (Sept)System.Math.Min(6, 6 - Check(left, "left") + Check(right, "right"));
        }
        /// <summary>Lukasiewicz strong conjunction: max(0, left + right - 6).</summary>
        public static Sept AndLukasiewicz(this Sept left, Sept right)
        {
            return (Sept)System.Math.Max(0, Check(left, "left") + Check(right, "right") - 6);
        }
        /// <summary>Lukasiewicz strong disjunction: addition that stops at 6.</summary>
        public static Sept OrLukasiewicz(this Sept left, Sept right)
        {
            return (Sept)System.Math.Min(6, Check(left, "left") + Check(right, "right"));
        }
        /// <summary>Goedel implication: Six when left is at most right, otherwise right.</summary>
        public static Sept ImpliesGodel(this Sept left, Sept right)
        {
            return Check(left, "left") <= Check(right, "right") ? (Sept)6 : right;
        }
        /// <summary>
        /// Implication of the seven-element Sugihara chain (-3..3 counted as 0..6), the matrix of RM:
        /// Not(left) Or right when left is at most right, otherwise Not(left) And right.
        /// </summary>
        public static Sept ImpliesSugihara(this Sept left, Sept right)
        {
            return Check(left, "left") <= Check(right, "right") ? left.Mirror().Max(right) : left.Mirror().Min(right);
        }
        /// <summary>The middle of three values by the numeric order.</summary>
        public static Sept Median(this Sept a, Sept b, Sept c)
        {
            return a.Min(b).Max(a.Max(b).Min(c));
        }

        // Field GF(7): 7 is prime, so every value except Zero has a multiplicative inverse.

        public static Sept Add(this Sept left, Sept right)
        {
            return (Sept)((Check(left, "left") + Check(right, "right")) % 7);
        }
        public static Sept Subtract(this Sept left, Sept right)
        {
            return (Sept)((Check(left, "left") - Check(right, "right") + 7) % 7);
        }
        /// <summary>Additive inverse (7 - X): only Zero stays in place.</summary>
        public static Sept Negate(this Sept value) { return (Sept)((7 - Check(value, "value")) % 7); }
        public static Sept Multiply(this Sept left, Sept right)
        {
            return (Sept)((Check(left, "left") * Check(right, "right")) % 7);
        }
        /// <summary>Multiplicative inverse (X to the fifth power). Zero has none.</summary>
        public static Sept Inverse(this Sept value)
        {
            int x = Check(value, "value");
            if (x == 0) throw new System.DivideByZeroException();
            return (Sept)(x * x * x * x * x % 7);
        }
        public static Sept Divide(this Sept left, Sept right)
        {
            return (Sept)(Check(left, "left") * (int)right.Inverse() % 7);
        }

        // Digits of balanced septenary, -3..3 (the same numbers as the unsigned digits of balanced-radix).
        // The order is kept and the digit 0 is the value 3.

        public static Sept FromBalanced(int digit)
        {
            if (digit < -3 || digit > 3) throw new System.ArgumentOutOfRangeException("digit");
            return (Sept)(digit + 3);
        }
        public static int ToBalanced(this Sept value) { return Check(value, "value") - 3; }

        // Ring operations: the values on a ring in the direction of adding 1, decided by how many steps apart.
        // The seven virtues are one reading; who prevails is a convention of this package (the Paley tournament on 7 points).

        /// <summary>Steps from left to right around the ring: right - left (mod 7).</summary>
        public static int Relation(this Sept left, Sept right) { return (Check(right, "right") - Check(left, "left") + 7) % 7; }
        // Left prevails when right is 1, 2 or 4 steps ahead: the non-zero squares modulo 7.
        private static bool LeftPrevails(Sept left, Sept right)
        {
            int d = left.Relation(right);
            return d < 3 || d == 4;
        }
        /// <summary>The one that prevails: left when right is 1, 2 or 4 steps ahead (or the same value), right when 3, 5 or 6.</summary>
        public static Sept Prevail(this Sept left, Sept right) { return LeftPrevails(left, right) ? left : right; }
        /// <summary>The one Prevail does not choose.</summary>
        public static Sept Succumb(this Sept left, Sept right) { return LeftPrevails(left, right) ? right : left; }
    }
}
