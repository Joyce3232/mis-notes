// 縮寫對照：縮寫 → [英文全名, 中文]。expand() 讓每一段落範圍內第一次出現的縮寫都附上全名。
export const ABBR = {
  '4G': ['fourth-generation mobile network', '第四代行動網路'], '5G': ['fifth-generation mobile network', '第五代行動網路'],
  AI: ['artificial intelligence', '人工智慧'], AR: ['augmented reality', '擴增實境'], ATM: ['automated teller machine', '自動櫃員機'], AUP: ['acceptable use policy', '可接受使用政策'],
  B2B: ['business-to-business', '企業對企業'], B2C: ['business-to-consumer', '企業對消費者'], C2C: ['consumer-to-consumer', '消費者對消費者'], BA: ['business analytics', '商業分析'], BI: ['business intelligence', '商業智慧'], BPM: ['business process management', '企業流程管理'], BYOD: ['bring your own device', '攜帶自有裝置'],
  CA: ['certificate authority', '憑證機構'], CAD: ['computer-aided design', '電腦輔助設計'], CAN: ['campus area network', '校園網路'], CASE: ['computer-aided software engineering', '電腦輔助軟體工程'], CD: ['compact disc', '光碟'],
  CDO: ['chief data officer', '資料長'], CIO: ['chief information officer', '資訊長'], CKO: ['chief knowledge officer', '知識長'], CPO: ['chief privacy officer', '隱私長'], CSO: ['chief security officer', '資安長'],
  CLTV: ['customer lifetime value', '顧客終身價值'], COP: ['community of practice', '實務社群', 'communities of practice'], CRM: ['customer relationship management', '顧客關係管理'],
  DBMS: ['database management system', '資料庫管理系統'], DDoS: ['distributed denial-of-service', '分散式阻斷服務'], DFD: ['data flow diagram', '資料流程圖'], DMCA: ['Digital Millennium Copyright Act', '數位千禧年著作權法'], DMZ: ['demilitarized zone', '非軍事區'], DNS: ['Domain Name System', '網域名稱系統'], DOI: ['digital object identifier', '數位物件識別碼'], DORA: ['DevOps Research and Assessment', 'DevOps 研究與評估團隊'], DevOps: ['development and operations', '開發與維運'], DoS: ['denial-of-service', '阻斷服務'], DSS: ['decision-support system', '決策支援系統'],
  EB: ['exabyte', '艾位元組'], ECM: ['enterprise content management', '企業內容管理'], EDI: ['electronic data interchange', '電子資料交換'], ERM: ['employee relationship management', '員工關係管理'], ERP: ['enterprise resource planning', '企業資源規劃'], ESS: ['executive support system', '高階主管支援系統'], EU: ['European Union', '歐盟'],
  'e-business': ['electronic business', '電子化企業'], 'e-commerce': ['electronic commerce', '電子商務'],
  FCC: ['Federal Communications Commission', '美國聯邦通訊委員會'], FIP: ['Fair Information Practices', '公平資訊慣例'], FIPS: ['Federal Information Processing Standards', '美國聯邦資訊處理標準'], FRED: ['Federal Reserve Economic Data', '美國聯準會經濟資料庫'], FTC: ['Federal Trade Commission', '美國聯邦貿易委員會'],
  GDPR: ['General Data Protection Regulation', '一般資料保護規則'], GDSS: ['group decision-support system', '群體決策支援系統'], GHz: ['gigahertz', '十億赫茲'], GIS: ['geographic information system', '地理資訊系統'], GPU: ['graphics processing unit', '圖形處理器'], GROVE: ['GRoup Outline Viewing Editor', '群組大綱編輯器'],
  HIPAA: ['Health Insurance Portability and Accountability Act', '健康保險可攜與責任法'], HR: ['human resources', '人力資源'], HTML: ['Hypertext Markup Language', '超文件標記語言'], HTML5: ['Hypertext Markup Language, version 5', '超文件標記語言第 5 版'], HTTP: ['Hypertext Transfer Protocol', '超文件傳輸協定'],
  IAB: ['Internet Architecture Board', '網際網路架構委員會'], ICANN: ['Internet Corporation for Assigned Names and Numbers', '網際網路名稱與號碼指配機構'], ID: ['identifier', '識別碼'], IEA: ['International Energy Agency', '國際能源總署'], IP: ['Internet Protocol', '網際網路協定'], IPv4: ['Internet Protocol version 4', '網際網路協定第 4 版'], IPv6: ['Internet Protocol version 6', '網際網路協定第 6 版'], IRR: ['internal rate of return', '內部報酬率'], IS: ['information system', '資訊系統'], ISP: ['Internet service provider', '網際網路服務業者'], IT: ['information technology', '資訊科技'], ITU: ['International Telecommunication Union', '國際電信聯盟'], IaaS: ['infrastructure as a service', '基礎建設即服務'], IoT: ['Internet of Things', '物聯網'],
  JAD: ['joint application design', '聯合應用設計'], JIT: ['just-in-time', '及時生產'], KMS: ['knowledge management system', '知識管理系統'], KPI: ['key performance indicator', '關鍵績效指標'], KWS: ['knowledge work system', '知識工作系統'], LAN: ['local area network', '區域網路'], LMS: ['learning management system', '學習管理系統'],
  MAN: ['metropolitan area network', '都會網路'], METR: ['Model Evaluation and Threat Research', '模型評估與威脅研究機構'], MIS: ['management information systems', '管理資訊系統'], MOOC: ['massive open online course', '大規模開放線上課程'], 'm-commerce': ['mobile commerce', '行動商務'],
  ML: ['machine learning', '機器學習'], NFC: ['near field communication', '近場通訊'], NIST: ['National Institute of Standards and Technology', '美國國家標準與技術研究院'], NLP: ['natural language processing', '自然語言處理'], NORA: ['nonobvious relationship awareness', '非顯著關係察覺'], NPR: ['National Public Radio', '美國全國公共廣播電臺'], NPV: ['net present value', '淨現值'], NoSQL: ['not only SQL', '非關聯式資料庫的通稱'], OLAP: ['online analytical processing', '線上分析處理'],
  PAPA: ['privacy, accuracy, property, accessibility', '隱私、正確性、財產權、取得權'], PB: ['petabyte', '拍位元組'], PC: ['personal computer', '個人電腦'], PERT: ['Program Evaluation and Review Technique', '計畫評核術'], PKI: ['public key infrastructure', '公開金鑰基礎建設'], PRM: ['partner relationship management', '夥伴關係管理'], PaaS: ['platform as a service', '平台即服務'],
  RAD: ['rapid application development', '快速應用開發'], RFC: ['Request for Comments', '網際網路標準文件'], RFID: ['radio frequency identification', '無線射頻辨識'], RFP: ['request for proposal', '需求建議書'], ROI: ['return on investment', '投資報酬率'], RSI: ['repetitive stress injury', '重複性勞損'],
  SCM: ['supply chain management', '供應鏈管理'], SEO: ['search engine optimization', '搜尋引擎最佳化'], SFA: ['sales force automation', '銷售自動化'], SLA: ['service level agreement', '服務水準協議'], SMTP: ['Simple Mail Transfer Protocol', '簡易郵件傳輸協定'], SOA: ['service-oriented architecture', '服務導向架構'], SP: ['Special Publication', 'NIST 特別出版品'], SQL: ['Structured Query Language', '結構化查詢語言'], SSL: ['Secure Sockets Layer', '安全通訊端層'], SaaS: ['software as a service', '軟體即服務'],
  TB: ['terabyte', '兆位元組'], TCO: ['total cost of ownership', '總持有成本'], TCP: ['Transmission Control Protocol', '傳輸控制協定'], 'TCP/IP': ['Transmission Control Protocol/Internet Protocol', '傳輸控制協定／網際網路協定'], TLS: ['Transport Layer Security', '傳輸層安全性協定'], TPS: ['transaction processing system', '交易處理系統'], TQM: ['total quality management', '全面品質管理'], TWh: ['terawatt-hour', '太瓦時，即十億度電'],
  URL: ['uniform resource locator', '網址'], US: ['United States', '美國'], UTM: ['unified threat management', '整合威脅管理'], VPN: ['virtual private network', '虛擬私有網路'], VR: ['virtual reality', '虛擬實境'], VoIP: ['Voice over Internet Protocol', '網路電話'],
  W3C: ['World Wide Web Consortium', '全球資訊網協會'], WAN: ['wide area network', '廣域網路'], WEP: ['Wired Equivalent Privacy', '有線等效加密'], WPA2: ['Wi-Fi Protected Access 2', '第二代 Wi-Fi 存取保護'], WPA3: ['Wi-Fi Protected Access 3', '第三代 Wi-Fi 存取保護'], WSN: ['wireless sensor network', '無線感測網路'], XML: ['Extensible Markup Language', '可延伸標記語言'],
};

// 第 12 章的 BPM 指企業績效管理，其餘各章指企業流程管理
const BY_CHAPTER = { 12: { BPM: ['business performance management', '企業績效管理'] } };
export const abbrOf = (k, ch) => BY_CHAPTER[ch]?.[k] ?? ABBR[k];
// 一般讀者當成普通字的縮寫只列在對照表，不在句中展開
const QUIET = new Set(['US', 'ID', 'PAPA']);
const alt = Object.keys(ABBR).sort((a, b) => b.length - a.length).map(k => k.replace(/^e-/, '[eE]-').replace('/', '\\/')).join('|');
const RE = () => new RegExp(`(?<![A-Za-z0-9_&@-])(${alt})(s?)(?![A-Za-z0-9])`, 'g');
const keyOf = k => k.replace(/^E-/, 'e-');
const plain = h => h.replace(/<[^>]*>/g, '');
const norm = s => s.toLowerCase().replace(/[-\s]+/g, ' ');
export const scan = text => new Set([...text.replace(/<[^>]*>/g, ' ').matchAll(RE())].map(m => keyOf(m[1])));
export const sorted = keys => [...keys].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
/** 在 text（純文字或行內 HTML）中，替 seen 裡還沒有的縮寫補上英文全名。 */
export function expand(text, lang, seen = new Set(), ch = 0) {
  const zh = lang === 'zh', P = plain(text); let depth = 0, pos = 0;
  return text.split(/(<[^>]*>)/).map((part, i) => {
    if (i % 2) return part; const base = pos; pos += part.length; let out = '', last = 0;
    const walk = to => { for (const c of part.slice(last, to)) depth += /[（(]/.test(c) ? 1 : /[）)]/.test(c) ? -1 : 0; out += part.slice(last, to); last = to; };
    for (const m of part.matchAll(RE())) {
      walk(m.index); const k = keyOf(m[1]), at = base + m.index, end = at + m[0].length, after = P.slice(end), before = P.slice(0, at);
      if (seen.has(k) || QUIET.has(k)) continue;
      const v = abbrOf(k, ch), full = m[2] ? (v[2] ?? `${v[0]}s`) : v[0], n = norm(v[2] ?? v[0]), n1 = norm(v[0]).replace(/s$/, '');
      if ([n, n1].some(x => norm(before.slice(-x.length - 30)).includes(x) || norm(after.slice(0, x.length + 30)).includes(x))) { seen.add(k); continue; }
      if (/^(-[A-Za-z]|[’']s\b| Quarterly)/.test(after)) continue;
      seen.add(k); walk(m.index + m[0].length);
      const open = after.match(/^ ?[（(]/);
      if (open && depth === 0 && part.slice(last, last + open[0].length) === open[0]) { walk(last + open[0].length); out += zh ? `${full}，` : `${full}; `; }
      else if (depth > 0) out += /[（(]$/.test(before) && /^[）),，]/.test(after) ? `, ${full}` : ` [${full}]`;
      else { out += zh ? `（${full}）` : ` (${full})`; if (zh && part[last] === ' ') last++; }
    }
    walk(part.length); return out;
  }).join('');
}
/** 一行縮寫說明，用在圖下方。回傳 [中文, 英文]。 */
export const legend = (keys, ch = 0) => { const L = sorted(keys).map(k => [k, ...abbrOf(k, ch)]); return L.length ? [`縮寫：${L.map(([k, e, z]) => `${k}（${e}，${z}）`).join('、')}`, `Abbreviations: ${L.map(([k, e]) => `${k} (${e})`).join('; ')}`] : null; };
/** 整篇內文：每個大標（h2）重新計算一次。 */
export function expandBody(html, lang, ch = 0) {
  let seen = new Set();
  return html.split(/(<\/?(?:p|li|td|th|tr|h\d|ul|ol|table|thead|tbody|blockquote)\b[^>]*>)/).map((x, i) => {
    if (i % 2) { if (/^<h2/.test(x)) seen = new Set(); return x; }
    return /^\s*(\[\[.*\]\])?\s*$/.test(x) ? x : expand(x, lang, seen, ch);
  }).join('');
}
