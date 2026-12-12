from pathlib import Path
from flask import Flask, send_from_directory, abort

BASE_DIR = Path(__file__).resolve().parent

app = Flask(__name__, static_folder=None)

@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")

@app.route("/<path:filename>")
def assets(filename):
    allowed = {".css", ".js", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico"}
    file_path = (BASE_DIR / filename).resolve()

    if file_path.parent != BASE_DIR or file_path.suffix.lower() not in allowed:
        abort(404)

    if not file_path.is_file():
        abort(404)

    return send_from_directory(BASE_DIR, filename)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
