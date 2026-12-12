"""Package Obsidian files after the site has validated the vault."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path("vault")
target = Path("dist/tarjetas-cardano.zip")
extensions = {".md", ".base", ".canvas", ".png", ".jpg", ".jpeg", ".webp", ".pdf"}

with ZipFile(target, "w", compression=ZIP_DEFLATED) as archive:
    for source in sorted(root.rglob("*")):
        path = source.relative_to(root)
        if any(part.startswith(".") for part in path.parts):
            continue
        if not source.is_file() or source.suffix.lower() not in extensions:
            continue
        if source.is_symlink() or not source.resolve().is_relative_to(root.resolve()):
            raise ValueError(f"Enlace externo en la bóveda: {path}")
        data = source.read_bytes()
        if source.suffix.lower() == ".md" and b"%%" in data:
            raise ValueError(f"Revisá los comentarios ocultos antes de publicar: {path}")
        archive.writestr("Tarjetas Cardano/" + path.as_posix(), data)
