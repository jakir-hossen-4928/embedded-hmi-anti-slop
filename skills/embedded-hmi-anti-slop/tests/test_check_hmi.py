import pathlib
import subprocess
import sys
import unittest

TEST_DIR = pathlib.Path(__file__).parent
SCANNER = TEST_DIR.parent / "scripts" / "check_hmi.py"


class ScannerTest(unittest.TestCase):
    def scan(self, fixture):
        return subprocess.run(
            [sys.executable, str(SCANNER), str(TEST_DIR / "fixtures" / fixture)],
            check=False, capture_output=True, text=True,
        )

    def test_operational_markup_and_documentation_link_pass(self):
        result = self.scan("good.html")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("0 findings", result.stdout)

    def test_explicit_anti_patterns_report_source_lines(self):
        result = self.scan("bad.html")
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        expected = {
            3: {"remote runtime asset"},
            5: {"gradient", "viewport units", "pure black/white"},
            6: {"pill radius", "shadow/glow"},
            7: {"glass/blur", "colored side stripe"},
            8: {"shimmer/bounce"},
            10: {"greeting in markup"},
            11: {"emoji in markup"},
            12: {"pill radius", "shadow/glow", "shimmer/bounce", "colored side stripe"},
        }
        actual = {}
        for finding in result.stdout.splitlines()[:-1]:
            _, line, rule = finding.rsplit(":", 2)
            actual.setdefault(int(line), set()).add(rule.strip())
        self.assertEqual(actual, expected)


if __name__ == "__main__":
    unittest.main()
