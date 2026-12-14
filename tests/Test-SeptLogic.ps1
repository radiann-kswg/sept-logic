# Run from the repository root: powershell -NoProfile -File tests/Test-SeptLogic.ps1
# Replays tests/vectors.txt (the results of the JavaScript implementation) with the C# implementation.
$ErrorActionPreference = 'Stop'
$source = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $PSScriptRoot '../unity/Runtime/SeptLogic.cs')
Add-Type -TypeDefinition ($source + @'
namespace RadianN.Logic
{
    public static class SeptLogicTests
    {
        // A line reads "function arguments... = result". The C# method has the same name with a capital first letter.
        public static int Run(string[] lines)
        {
            int count = 0;
            System.Collections.Generic.HashSet<string> seen = new System.Collections.Generic.HashSet<string>();
            foreach (string line in lines)
            {
                if (line.Length == 0) continue;
                string[] sides = line.Split(new[] { " = " }, System.StringSplitOptions.None);
                string[] t = sides[0].Split(' ');
                string name = char.ToUpperInvariant(t[0][0]) + t[0].Substring(1);
                System.Reflection.MethodInfo method = typeof(SeptLogic).GetMethod(name);
                if (method == null) throw new System.Exception("No method " + name);
                System.Reflection.ParameterInfo[] parameters = method.GetParameters();
                if (parameters.Length != t.Length - 1) throw new System.Exception(name + " takes " + parameters.Length + " argument(s)");
                object[] args = new object[parameters.Length];
                for (int i = 0; i < args.Length; i++)
                {
                    int v = int.Parse(t[i + 1]);
                    args[i] = parameters[i].ParameterType == typeof(Sept) ? (object)(Sept)v : v;
                }
                string actual;
                try { actual = System.Convert.ToInt32(method.Invoke(null, args)).ToString(); }
                catch (System.Reflection.TargetInvocationException e)
                {
                    System.Exception inner = e.InnerException;
                    actual = inner is System.DivideByZeroException ? "!zero"
                        : inner is System.ArgumentOutOfRangeException ? "!range" : inner.GetType().Name;
                }
                if (actual != sides[1]) throw new System.Exception(line + ", but C# gives " + actual);
                seen.Add(name);
                count++;
            }
            foreach (System.Reflection.MethodInfo method in typeof(SeptLogic).GetMethods(System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Static))
                if (!seen.Contains(method.Name)) throw new System.Exception(method.Name + " has no line in vectors.txt");

            if ((int)SeptTruth.False != 0 || (int)SeptTruth.Middle != 3 || (int)SeptTruth.True != 6
                || SeptTruth.Middle.Not() != SeptTruth.Middle || SeptTruth.True.Not() != SeptTruth.False
                || Sept.Diligence.ToString() != "Diligence" || (int)Sept.BrotherlyLove != 2
                || Sept.Patience.Divide(Sept.BrotherlyLove) != Sept.Abstinence
                || Sept.Humility.Prevail(Sept.Chastity) != Sept.Humility || Sept.Humility.Succumb(Sept.Patience) != Sept.Humility)
                throw new System.Exception("named values failed");
            return count;
        }
    }
}
'@) -Language CSharp
$lines = [System.IO.File]::ReadAllLines((Join-Path $PSScriptRoot 'vectors.txt'))
$count = [RadianN.Logic.SeptLogicTests]::Run($lines)
Write-Output "Passed all $count sept cases."

# The C# version of the cheatsheat examples runs in a child process,
# because the body .cs cannot be added twice with Add-Type in one session.
& powershell -NoProfile -File (Join-Path $PSScriptRoot '../cheatsheat/tests/Test-SeptRadix.ps1')
if ($LASTEXITCODE -ne 0) { throw 'cheatsheat/tests/Test-SeptRadix.ps1 failed' }
