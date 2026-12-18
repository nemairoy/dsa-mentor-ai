import ast
import re
import unittest
from pathlib import Path

from app.core.rag.document_loader import ContentDocumentLoader


class CurriculumTests(unittest.TestCase):
    def test_lesson_text_and_code_are_ready_for_retrieval(self) -> None:
        root = Path(__file__).resolve().parents[3] / "content"
        documents = ContentDocumentLoader(str(root)).load()
        self.assertGreater(len(documents), 0)
        for document in documents:
            with self.subTest(lesson=document.lesson_id):
                self.assertNotIn("<!--3d", document.markdown)
                self.assertIn("## Worked example\n\n1. ", document.markdown)
                self.assertIn("\n3. ", document.markdown)
                for code in re.findall(r"```python\n(.*?)\n```", document.markdown, re.DOTALL):
                    ast.parse(code, filename=document.file_path)
