from pathlib import Path
import os
import subprocess
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile


def main():
    root = Path(__file__).resolve().parents[1]
    output = root / "beryl.zip"
    listed = subprocess.check_output(
        ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"],
        cwd=root,
    )
    paths = sorted({os.fsdecode(name) for name in listed.split(b"\0") if name})

    with NamedTemporaryFile(dir=root, prefix=".beryl-", suffix=".zip", delete=False) as temp:
        temporary = Path(temp.name)

    try:
        with ZipFile(temporary, "w", compression=ZIP_DEFLATED) as archive:
            for name in paths:
                source = root / name
                if source.is_symlink():
                    raise ValueError(f"Cannot archive symbolic link: {name}")
                if source.is_file() and source != output:
                    archive.write(source, f"beryl/{name}")
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)

    print(f"Created {output}")


if __name__ == "__main__":
    main()
