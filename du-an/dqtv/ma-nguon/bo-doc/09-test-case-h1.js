{
  BO_DOC.push({
    ten: 'test-case-h1',
    mo_ta: 'bộ test case H1 từ XLSX',
    nhan: (ten, chu) => /^\s*\{\s*"loai"\s*:\s*"ita-test-case-h1"/.test(chu),
    doc: (ten, chu) => {
      const data = JSON.parse(chu);
      if (data.phien_ban !== 1 || !Array.isArray(data.tc) || !data.tc.length || !Array.isArray(data.uu_tien_de_xuat)) throw new Error('Dữ liệu test case H1 không hợp lệ');
      return { test_case_h1: [data] };
    },
  });
}
