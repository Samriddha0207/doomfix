import io
import zipfile

import pytest
from fastapi import HTTPException

from app import apply_patch_set, extract_safe_text_files, health


def test_health_reports_api_ready():
    result = health()
    assert result["status"] == "ok"
    assert "gemini_configured" in result


def test_patch_set_updates_only_requested_line():
    files = {"checkout.py": "def total():\n    return 10\n"}
    updated, diffs = apply_patch_set(files, [{"file": "checkout.py", "line": 2, "patch": "return 0"}])
    assert updated["checkout.py"].splitlines()[1] == "    return 0"
    assert files["checkout.py"].splitlines()[1] == "    return 10"
    assert len(diffs) == 1


def test_nested_repository_files_can_be_executed():
    files = {
        "src/checkout.py": "def total():\n    return 10\n",
        "tests/test_checkout.py": "from src.checkout import total\n\ndef test_total():\n    assert total() == 10\n",
    }
    from app import run_tests

    result = run_tests(files)
    assert result["passed"] is True


def test_zip_upload_rejects_path_traversal_and_keeps_safe_files():
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w") as archive:
        archive.writestr("../escape.py", "raise RuntimeError()")
        archive.writestr("src/main.py", "print('safe')")
    files = extract_safe_text_files(stream.getvalue())
    assert "src/main.py" in files
    assert "../escape.py" not in files


def test_zip_upload_rejects_invalid_archive():
    with pytest.raises(HTTPException) as error:
        extract_safe_text_files(b"not a zip")
    assert error.value.status_code == 400
