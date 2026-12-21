"""Account for each workbook question using Python's standard library."""
import csv
import hashlib
import json
import sys
import xml.etree.ElementTree as ET
import zipfile
from collections import Counter
from pathlib import Path


def verify(workbook, script, output):
    ns = {"s": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
    with zipfile.ZipFile(workbook) as archive:
        strings = []
        if "xl/sharedStrings.xml" in archive.namelist():
            strings = ["".join(x.itertext()) for x in ET.fromstring(archive.read("xl/sharedStrings.xml")).findall("s:si", ns)]
        rows = []
        for row in ET.fromstring(archive.read("xl/worksheets/sheet2.xml")).findall(".//s:row", ns)[1:]:
            cells = {}
            for cell in row:
                column = "".join(c for c in cell.attrib["r"] if c.isalpha())
                value = cell.find("s:v", ns)
                cells[column] = strings[int(value.text)] if cell.attrib.get("t") == "s" else "".join(cell.itertext())
            if cells.get("A"):
                rows.append(cells)
    text = Path(script).read_text()
    embedded = json.loads(text.split("/*BO_CAU*/", 1)[1].split("/*HET_BO_CAU*/", 1)[0])
    ids = {c["id"] for c in embedded}
    assert len(rows) == 226 and len({r["A"] for r in rows}) == 226, "Workbook count/IDs changed"
    assert len(ids) == len(embedded) == 164, "Embedded count/IDs changed"
    records = []
    expected = set()
    for row in rows:
        fn, role = row.get("B", ""), row.get("D", "")
        if fn.startswith("AI-3"):
            route, reason = "classification", "AI-3 phân loại phản ánh: cần luồng kiểm thử phân loại"
        elif fn.startswith("AI-2") or "di động" in role:
            route, reason = "mobile", "Luồng ứng dụng di động: cần kiểm thử trên ứng dụng"
        else:
            assert fn.startswith(("AI-1", "AI-4")), f"Unknown function: {fn}"
            route, reason = "web", "Khung Hỏi đáp web; ca trong hồ sơ cần bật tùy chọn và mở đúng hồ sơ" if "hồ sơ" in fn else "Khung Hỏi đáp web; lọc theo vai"
            expected.add(row["A"])
        records.append({"id": row["A"], "function": fn, "role": role, "route": route, "embedded": row["A"] in ids, "reason": reason})
    assert ids == expected, f"Missing web IDs: {expected - ids}; unexpected: {ids - expected}"
    counts = dict(Counter(r["route"] for r in records))
    result = {"workbook": str(workbook), "workbookSha256": hashlib.sha256(Path(workbook).read_bytes()).hexdigest(), "counts": counts, "total": len(records), "items": records}
    output = Path(output)
    output.with_suffix(".json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    with output.with_suffix(".csv").open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=records[0].keys())
        writer.writeheader()
        writer.writerows(records)
    print(json.dumps({"total": 226, **counts}, ensure_ascii=False))


if __name__ == "__main__":
    verify(*sys.argv[1:])
