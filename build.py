"""Builds the static site into _site/. Only needs the Python standard library.

The legal texts in content/ are the same Markdown files as in the app
(app/assets/legal/): copy them over whenever they change there.
"""
import html
import pathlib
import re
import shutil

OWNER = "Diego Martínez Gilabert"
EMAIL = "hola.bebaapp@gmail.com"
URL = "https://beba-app.github.io"

ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "_site"
PAGES = {
    "privacidad": "Política de privacidad",
    "condiciones": "Condiciones de uso",
    "eliminar-cuenta": "Eliminar tu cuenta",
}
FOOTER = (
    '<footer><div class="wrap"><img src="assets/wordmark.svg" alt="Beba">'
    + "".join(f'<a href="{slug}.html">{title}</a>' for slug, title in PAGES.items())
    + "</div></footer>"
)


def page(title, description, slug, body, css="style.css"):
    return f"""<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="479XYidndDg1qA_U0TY03eyG1EVJGnmpia5OXerX_SY">
<title>{title}</title>
<meta name="description" content="{description}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<link rel="canonical" href="{URL}/{slug}">
<link rel="icon" href="assets/icon.svg">
<link rel="stylesheet" href="{css}">
</head>
<body>
{body}
</body>
</html>
"""


def markdown(text):
    """Headings, lists and paragraphs: all the legal texts use."""
    text = text.replace("{{owner}}", OWNER)
    blocks = []
    for block in re.split(r"\n\s*\n", text.strip()):
        block = html.escape(block, quote=False)
        if block.startswith("## "):
            blocks.append(f"<h2>{block[3:]}</h2>")
        elif block.startswith("- "):
            items = "".join(f"<li>{line[2:]}</li>" for line in block.splitlines())
            blocks.append(f"<ul>{items}</ul>")
        elif block.startswith("1. "):
            items = "".join(f"<li>{line.split('. ', 1)[1]}</li>" for line in block.splitlines())
            blocks.append(f"<ol>{items}</ol>")
        else:
            blocks.append(f"<p>{block}</p>")
    return "\n".join(blocks).replace("{{email}}", f'<a href="mailto:{EMAIL}">{EMAIL}</a>')


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(ROOT / "assets", OUT / "assets")
    for name in ("style.css", "home.css", "day.js"):
        shutil.copy(ROOT / name, OUT)
    home = (ROOT / "content/index.html").read_text("utf-8")
    description = "Apunta siestas, tomas y pañales, y descubre cuándo le toca dormir."
    (OUT / "index.html").write_text(
        page("Beba: entiende el ritmo de tu bebé", description, "", home, "home.css"), "utf-8")
    for slug, title in PAGES.items():
        body = (
            '<header class="top"><div class="wrap"><a href="./">'
            '<img src="assets/wordmark.svg" alt="Beba, inicio"></a></div></header>'
            f'<main class="wrap doc"><h1>{title}</h1>'
            f'{markdown((ROOT / "content" / f"{slug}.md").read_text("utf-8"))}</main>'
            f'{FOOTER}'
        )
        (OUT / f"{slug}.html").write_text(
            page(f"{title} · Beba", f"{title} de Beba." if slug != "eliminar-cuenta" else "Cómo eliminar tu cuenta de Beba y tus datos.", f"{slug}.html", body), "utf-8")


if __name__ == "__main__":
    main()
