import json
import os
import re
import urllib.error
import urllib.request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_REL_PATH = os.path.join("js", "config.js")


def test_file_exist():
    required_files = [
        "index.html",
        CONFIG_REL_PATH,
        os.path.join("css", "components.css"),
        os.path.join("css", "layout.css"),
        os.path.join("css", "pages.css"),
        os.path.join("css", "reset.css"),
        os.path.join("css", "variables.css"),
    ]
    for rel_path in required_files:
        full_path = os.path.join(ROOT_DIR, rel_path)
        assert os.path.isfile(full_path), f"File tidak ditemukan: {rel_path}"


def test_valid_syntax():
    # Validasi dasar sintaks/struktur HTML dan JS utama tidak kosong & tag/kurung seimbang
    index_path = os.path.join(ROOT_DIR, "index.html")
    with open(index_path, "r", encoding="utf-8") as f:
        html_content = f.read().strip()
    assert len(html_content) > 0, "index.html kosong"
    assert "<html" in html_content.lower() and "</html>" in html_content.lower(), "Struktur HTML tidak valid"

    config_path = os.path.join(ROOT_DIR, CONFIG_REL_PATH)
    with open(config_path, "r", encoding="utf-8") as f:
        js_content = f.read().strip()
    assert len(js_content) > 0, "config.js kosong"
    assert js_content.count("{") == js_content.count("}"), "Kurung kurawal { } di config.js tidak seimbang"


def test_api_key_not_empty():
    # Ambil API key dari env/GitHub Secret atau cek konfigurasi lokal
    api_key = (
        os.environ.get("OMDB_API_KEY")
        or os.environ.get("MOVIE_API_KEY")
        or ""
    ).strip()

    if not api_key:
        config_path = os.path.join(ROOT_DIR, CONFIG_REL_PATH)
        with open(config_path, "r", encoding="utf-8") as f:
            text = f.read()
        match = re.search(r'(?:API_KEY|apiKey)\s*[:=]\s*[\'"]([^\'"]+)[\'"]', text)
        api_key = match.group(1).strip() if match else ""

    assert len(api_key) > 0, "API Key tidak boleh kosong"


def test_response_code_200_and_valid_json():
    test_url = os.environ.get("TEST_API_URL", "https://jsonplaceholder.typicode.com/posts/1")
    req = urllib.request.Request(test_url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            status_code = resp.getcode()
            body = resp.read().decode("utf-8")
    except urllib.error.URLError as exc:
        raise AssertionError(f"Gagal mengakses endpoint API: {exc}") from exc

    # Test case: Response Code harus 200
    assert status_code == 200, f"Response code bukan 200, melainkan {status_code}"

    # Test case: Valid JSON response
    try:
        parsed = json.loads(body)
    except json.JSONDecodeError as exc:
        raise AssertionError(f"Response bukan JSON yang valid: {exc}") from exc
    assert parsed is not None, "JSON response kosong"


if __name__ == "__main__":
    test_file_exist()
    test_valid_syntax()
    test_api_key_not_empty()
    test_response_code_200_and_valid_json()
    print("SEMUA TEST CASE BERHASIL (PASS)")