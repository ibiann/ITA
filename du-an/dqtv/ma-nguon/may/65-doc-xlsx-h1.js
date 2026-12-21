const TC_H1_SHEETS = ['TC-DC', 'TC-MCT1', 'TC-MCT2', 'TC-MCT3', 'TC-MOB', 'TC-AI'];
const TC_H1_REQUIRED = ['Mã ca', 'Mã gốc', 'Phân hệ', 'Mã quy trình / chức năng', 'Bước / chức năng kiểm', 'Tên ca', 'Tiền điều kiện / tình huống', 'Thao tác', 'Kết quả mong đợi'];

function giaiMaXML(s) {
  return String(s || '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, e) => {
    if (e[0] === '#') {
      const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      if (!Number.isInteger(n) || n < 0 || n > 0x10ffff) throw new Error('Ký tự XML không hợp lệ');
      return String.fromCodePoint(n);
    }
    return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[e.toLowerCase()];
  });
}

function docXMLH1(s, ten) {
  const doc = new DOMParser().parseFromString(s, 'application/xml');
  if (doc.getElementsByTagName('parsererror').length) throw new Error('XML không hợp lệ: ' + ten);
  return doc;
}

function dongXLSXH1(xml, ten, shared) {
  if (!/<worksheet\b/.test(xml) || !/<\/worksheet\s*>\s*$/.test(xml) || !/<sheetData\b/.test(xml) || !/<\/sheetData\s*>/.test(xml)) throw new Error('Trang XLSX không đầy đủ: ' + ten);
  const rows = [], regex = /<row\b([^>]*)>([\s\S]*?)<\/row\s*>/g;
  let match;
  while ((match = regex.exec(xml))) {
    const number = Number((/\br="(\d+)"/.exec(match[1]) || [])[1]);
    if (!number) throw new Error('Thiếu số dòng trong ' + ten);
    const cells = [], pattern = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c\s*>)/g;
    let count = 0;
    let cell;
    while ((cell = pattern.exec(match[2]))) {
      count++;
      const ref = /\br="([A-Z]+)\d+"/.exec(cell[1]);
      if (!ref) throw new Error('Thiếu địa chỉ ô trong ' + ten + ' dòng ' + number);
      let col = 0; for (const c of ref[1]) col = col * 26 + c.charCodeAt(0) - 64;
      if (col > 256) throw new Error('Quá nhiều cột trong ' + ten);
      const body = cell[2] || '', kind = (/\bt="([^"]+)"/.exec(cell[1]) || [])[1] || 'n';
      if (/<f(?:\s|>)/.test(body)) throw new Error('Không hỗ trợ ô công thức trong ' + ten + ' dòng ' + number);
      let value = '';
      if (kind === 'inlineStr') value = [...body.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t\s*>/g)].map(m => giaiMaXML(m[1])).join('');
      else if (kind === 's') {
        const raw = (/<v(?:\s[^>]*)?>([\s\S]*?)<\/v\s*>/.exec(body) || [])[1];
        const index = Number(raw); if (raw == null || !Number.isInteger(index) || index < 0 || index >= shared.length) throw new Error('Chỉ số chuỗi không hợp lệ trong ' + ten);
        value = shared[index];
      } else if (['n', 'str', 'b', 'e', 'd'].includes(kind)) value = giaiMaXML((/<v(?:\s[^>]*)?>([\s\S]*?)<\/v\s*>/.exec(body) || [])[1] || '');
      else throw new Error('Kiểu ô chưa hỗ trợ: ' + kind + ' trong ' + ten);
      if (cells[col - 1] !== undefined) throw new Error('Ô trùng trong ' + ten + ' dòng ' + number);
      cells[col - 1] = value;
    }
    if (count !== (match[2].match(/<c\b/g) || []).length) throw new Error('Ô XLSX không đầy đủ trong ' + ten + ' dòng ' + number);
    rows.push({ so_dong: number, o: cells });
  }
  if (!rows.length || rows.length !== (xml.match(/<row\b/g) || []).length) throw new Error('Dòng XLSX không đầy đủ trong ' + ten);
  return rows;
}

async function docXLSXH1(file) {
  const files = await docZip(file), byName = new Map();
  for (const f of files) { if (byName.has(f.ten)) throw new Error('Tệp XLSX có mục trùng: ' + f.ten); byName.set(f.ten, f); }
  const lay = async name => { const f = byName.get(name); if (!f) throw new Error('XLSX thiếu ' + name); return await f.lay(); };
  const book = docXMLH1(await lay('xl/workbook.xml'), 'workbook.xml');
  const rels = docXMLH1(await lay('xl/_rels/workbook.xml.rels'), 'workbook.xml.rels');
  const links = new Map([...rels.getElementsByTagNameNS('*', 'Relationship')].filter(x => !x.getAttribute('TargetMode')).map(x => [x.getAttribute('Id'), x.getAttribute('Target')]));
  const sheets = new Map();
  for (const node of book.getElementsByTagNameNS('*', 'sheet')) {
    const name = node.getAttribute('name'), id = node.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    if (sheets.has(name)) throw new Error('Trang XLSX trùng tên: ' + name);
    const target = links.get(id); if (!target) throw new Error('Không tìm thấy dữ liệu trang ' + name);
    const u = new URL(target, 'https://ita.invalid/xl/');
    if (u.origin !== 'https://ita.invalid' || !u.pathname.startsWith('/xl/worksheets/')) throw new Error('Đường dẫn trang không hợp lệ: ' + name);
    sheets.set(name, u.pathname.slice(1));
  }
  for (const name of TC_H1_SHEETS) if (!sheets.has(name)) throw new Error('Không phải bộ TC H1: thiếu trang ' + name);
  let shared = [];
  if (byName.has('xl/sharedStrings.xml')) {
    const doc = docXMLH1(await lay('xl/sharedStrings.xml'), 'sharedStrings.xml');
    shared = [...doc.getElementsByTagNameNS('*', 'si')].map(si => [...si.getElementsByTagNameNS('*', 't')].map(t => t.textContent).join(''));
  }
  const names = [...TC_H1_SHEETS, ...(sheets.has('Uu tien cao - de xuat') ? ['Uu tien cao - de xuat'] : [])];
  const entries = names.map(name => byName.get(sheets.get(name)));
  if (entries.some(x => !x) || entries.reduce((n, x) => n + x.giaiNen, 0) > 200 * 1024 * 1024) throw new Error('Tệp H1 thiếu trang hoặc dữ liệu giải nén vượt 200 MB');
  const cases = [], priority = [], seen = new Set();
  for (const name of names) {
    CO.tienDo = 'Đang đọc test case H1: ' + name; capNhatBang();
    await new Promise(resolve => setTimeout(resolve, 0));
    const rows = dongXLSXH1(await lay(sheets.get(name)), name, shared), head = rows[0].o;
    if (new Set(head.filter(Boolean)).size !== head.filter(Boolean).length || TC_H1_REQUIRED.some(x => !head.includes(x))) throw new Error('Cột H1 không hợp lệ trong trang ' + name);
    for (const row of rows.slice(1)) {
      const cells = Object.fromEntries(head.map((h, i) => [h, row.o[i] || '']).filter(([h]) => h));
      const ma = cells['Mã ca']; if (!ma) { if (row.o.some(Boolean)) throw new Error('Dòng thiếu mã ca: ' + name + ':' + row.so_dong); continue; }
      if (name !== 'Uu tien cao - de xuat') { if (seen.has(ma)) throw new Error('Mã ca trùng: ' + ma); seen.add(ma); }
      (name === 'Uu tien cao - de xuat' ? priority : cases).push({ trang: name, dong: row.so_dong, cot: cells });
    }
  }
  if (!cases.length) throw new Error('Bộ H1 không có test case');
  return { loai: 'ita-test-case-h1', phien_ban: 1, tc: cases, uu_tien_de_xuat: priority };
}
