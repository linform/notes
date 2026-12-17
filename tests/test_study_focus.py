"""Run the dependency-free study-focus frontend interaction tests in unittest."""
from pathlib import Path
import shutil
import subprocess
import unittest


NODE = shutil.which('node')
ROOT = Path(__file__).resolve().parents[1]


@unittest.skipUnless(NODE, 'Node.js is unavailable; run tests/test_study_focus.js directly')
class StudyFocusTests(unittest.TestCase):
    def test_highlight_toggle_and_exam_checklist_interactions(self):
        result = subprocess.run(
            [NODE, '--test', str(ROOT / 'tests/test_study_focus.js')],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding='utf-8',
            timeout=20,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == '__main__':
    unittest.main()
