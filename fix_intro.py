from pathlib import Path
import re
import shutil

file = Path("intro.css")

if not file.exists():
    raise SystemExit("ERROR: intro.css not found. Run this from ~/wfg.")

css = file.read_text()

def replace_rule(source, selector, replacement):
    pattern = re.escape(selector) + r"\s*\{[^}]*\}"
    updated, count = re.subn(
        pattern,
        lambda match: replacement,
        source,
        count=1
    )

    if count != 1:
        raise ValueError(f"Could not uniquely locate: {selector}")

    return updated


try:
    updated = css

    updated = replace_rule(
        updated,
        ".intro-screen .scroll-scene",
        """.intro-screen .scroll-scene {
    position: relative;
    width: min(100%, 360px);
    box-sizing: border-box;
    margin: 0 auto;
    padding: 0 12px;
}"""
    )

    updated = replace_rule(
        updated,
        ".intro-screen .scroll-roller",
        """.intro-screen .scroll-roller {
    position: relative;
    z-index: 2;
    display: block;
    width: 100%;
    height: 19px;
    box-sizing: border-box;
    border: 2px solid #a97942;
    border-radius: 20px;
    pointer-events: auto;
    background: linear-gradient(
        180deg,
        #f7dfaa,
        #b9874e 45%,
        #f3d49a
    );
    box-shadow: 0 4px 9px #693b3025;
}"""
    )

    mobile_start = updated.index("@media (max-width: 480px)")
    mobile_end = updated.find("@media (prefers-reduced-motion", mobile_start)

    if mobile_end == -1:
        mobile_end = len(updated)

    before = updated[:mobile_start]
    mobile = updated[mobile_start:mobile_end]
    after = updated[mobile_end:]

    mobile = replace_rule(
        mobile,
        ".intro-screen .scroll-paper.is-open",
        """.intro-screen .scroll-paper.is-open {
        height: 700px;
        max-height: 700px;
    }"""
    )

    mobile = replace_rule(
        mobile,
        ".intro-screen .scroll-paper-content",
        """.intro-screen .scroll-paper-content {
        min-height: 700px;
        padding: 18px 12px;
        box-sizing: border-box;
    }"""
    )

    updated = before + mobile + after

except (ValueError, ValueError) as error:
    raise SystemExit(f"UPDATE ABORTED: {error}\nOriginal CSS was not changed.")

shutil.copy2(file, "intro.css.bak")
file.write_text(updated)

print("SUCCESS: intro.css updated.")
print("BACKUP: intro.css.bak")
