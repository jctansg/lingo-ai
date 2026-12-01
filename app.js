/* ==================================================================
 * Lingo AI — roleplay · stories + quiz · vocabulary + flashcards · grammar coach.
 * ES module. UI strings come from ./i18n.js (t()) selected by <html lang>.
 * ================================================================== */
import { t, applyStaticI18n } from './i18n.js';

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const LS_KEY = 'lingo-ai';
const DEFAULT_CFG = { baseUrl:'', apiKey:'', model:'', temperature:0.7 };

const LANGS = [
  { id:'es', name:'Spanish',    native:'Español',        code:'es-ES' },
  { id:'fr', name:'French',     native:'Français',       code:'fr-FR' },
  { id:'de', name:'German',     native:'Deutsch',        code:'de-DE' },
  { id:'it', name:'Italian',    native:'Italiano',       code:'it-IT' },
  { id:'pt', name:'Portuguese', native:'Português',      code:'pt-BR' },
  { id:'ja', name:'Japanese',   native:'日本語',          code:'ja-JP' },
  { id:'ko', name:'Korean',     native:'한국어',          code:'ko-KR' },
  { id:'zh', name:'Chinese',    native:'中文',            code:'zh-CN' },
  { id:'ar', name:'Arabic',     native:'العربية',         code:'ar-SA', rtl:true },
  { id:'ru', name:'Russian',    native:'Русский',        code:'ru-RU' },
  { id:'hi', name:'Hindi',      native:'हिन्दी',           code:'hi-IN' },
  { id:'id', name:'Indonesian', native:'Bahasa Indonesia',code:'id-ID' },
  { id:'ms', name:'Malay',      native:'Bahasa Melayu',   code:'ms-MY' },
  { id:'vi', name:'Vietnamese', native:'Tiếng Việt',     code:'vi-VN' },
  { id:'tr', name:'Turkish',    native:'Türkçe',         code:'tr-TR' },
  { id:'th', name:'Thai',       native:'ไทย',             code:'th-TH' },
  { id:'nl', name:'Dutch',      native:'Nederlands',     code:'nl-NL' },
  { id:'pl', name:'Polish',     native:'Polski',         code:'pl-PL' },
  { id:'en', name:'English',    native:'English',        code:'en-US' }
];

const LEVELS = {
  beginner:     { label:'Beginner',     hint:'Short sentences, present tense, the 1,000 most useful words. One step at a time.' },
  intermediate: { label:'Intermediate', hint:'Everyday past and future, opinions and small stories. Some new vocabulary each turn.' },
  advanced:     { label:'Advanced',     hint:'Natural pace, idioms, nuance and register. Corrections focus on sounding native.' }
};

const SCENES = [
  { id:'restaurant', name:'Ordering food',  sub:'restaurant',  icon:'plate',  ai:'a server in a busy restaurant', you:'a customer', goal:'Order a meal, ask what is in a dish, and pay.',       ex:'a tiny ramen shop at midnight, I\'m a jet-lagged tourist' },
  { id:'market',     name:'Bargaining',     sub:'market stall',icon:'tag',    ai:'a market stallholder', you:'a shopper', goal:'Ask prices, haggle politely, and buy.',                    ex:'a night market, I\'m bargaining for a gift' },
  { id:'directions', name:'Directions',     sub:'lost in town',icon:'map',    ai:'a friendly local passer-by', you:'a lost visitor', goal:'Ask the way and understand the answer.',       ex:'a confusing metro station, I need to reach the museum' },
  { id:'interview',  name:'Job interview',  sub:'interview',   icon:'case',   ai:'a hiring manager', you:'a candidate', goal:'Introduce yourself, describe experience, ask a question.', ex:'a startup interview for a designer role, my first job' },
  { id:'hotel',      name:'Hotel check-in', sub:'reception',   icon:'bed',    ai:'a hotel receptionist', you:'a guest', goal:'Check in, ask about breakfast, sort out a problem.',     ex:'a hotel in Vienna, my room key doesn\'t work' },
  { id:'doctor',     name:'At the doctor',  sub:'clinic',      icon:'cross',  ai:'a doctor', you:'a patient', goal:'Describe symptoms and understand the advice.',                 ex:'a cold clinic, I\'ve had a fever for three days' },
  { id:'cafe',       name:'Café order',     sub:'coffee',      icon:'cup',    ai:'a barista', you:'a customer', goal:'Order a drink exactly how you like it.',                   ex:'a specialty coffee shop, I want something not too sweet' },
  { id:'phone',      name:'Phone call',     sub:'rescheduling',icon:'phone',  ai:'a colleague on the phone', you:'you', goal:'Reschedule a meeting and confirm the details.',      ex:'a call with my manager about moving Thursday\'s meeting' },
  { id:'airport',    name:'At the airport', sub:'check-in',    icon:'plane',  ai:'a check-in agent', you:'a passenger', goal:'Check a bag and ask about a delay.',                 ex:'a delayed flight, I need to rebook' }
];

const FOCUS = [
  { id:'tenses',   name:'Tenses',            ask:'verb tenses and when to use which' },
  { id:'structure',name:'Sentence structure', ask:'word order and sentence structure' },
  { id:'politeness',name:'Polite vs casual', ask:'politeness, register and formality' },
  { id:'articles', name:'Articles & gender', ask:'articles, gender and agreement' },
  { id:'prepositions', name:'Prepositions',  ask:'prepositions and case' },
  { id:'particles',name:'Particles',         ask:'particles and connectors' }
];

const SCENE_ICON = {
  plate:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M3 19h18M9 7.5V6M12 7.5V6M15 7.5V6"/>',
  tag:'<path d="M4 10.5V5h5.5L20 15.5 15.5 20z"/><circle cx="8" cy="9" r="1.3"/>',
  map:'<path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  case:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/>',
  bed:'<path d="M3 7v11M3 12h18v6M21 12a3 3 0 0 0-3-3h-6v3"/><circle cx="7" cy="9.5" r="1.8"/>',
  cross:'<path d="M12 4v16M4 12h16"/>',
  cup:'<path d="M5 7h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 8h2.5a2.5 2.5 0 0 1 0 5H16"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  plane:'<path d="M10 20l2-6 7-7a2 2 0 0 0-3-3l-7 7-6 2 3 3 3-1 1 3z"/>'
};

const S = {
  cfg: Object.assign({}, DEFAULT_CFG),
  theme:'light',
  tab:'roleplay',
  learn:'es',
  native:'en',
  level:'beginner',
  rp:{ scene:'restaurant', detail:'', their:'', your:'', turns:[], sceneName:'', goal:'' },
  story:null,
  quiz:{},
  vocab:null,
  vocabMode:'list',
  fc:{ i:0, flip:false },
  grammar:null,
  grFocus:'tenses',
  grText:'',
  known:{},
  busy:''
};

/* ------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------ */
/**
 * HTML-escape a value for safe interpolation into markup.
 * * @param {*} s - value to escape (null/undefined become empty string)
 * * @returns {string} escaped HTML-safe string
 */
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
    { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
  ));
}
/**
 * Find a LANGS entry by id, falling back to the first entry.
 * * @param {string} id - language id (e.g. 'es')
 * * @returns {object} the LANGS record
 */
function langOf(id){ return LANGS.find(l => l.id === id) || LANGS[0]; }
/**
 * English display name of a language id.
 * * @param {string} id
 * * @returns {string}
 */
function langName(id){ return langOf(id).name; }
/**
 * Endonym (native name) of a language id.
 * * @param {string} id
 * * @returns {string}
 */
function langNative(id){ return langOf(id).native; }
/**
 * Whether a language id is right-to-left.
 * * @param {string} id
 * * @returns {boolean}
 */
function isRtl(id){ return !!langOf(id).rtl; }
/**
 * Localized label of the current learner level.
 * * @returns {string}
 */
function levelLabel(){ return t('level.' + S.level); }
/**
 * Localized hint describing the current learner level.
 * * @returns {string}
 */
function levelHint(){ return t('level.hint.' + S.level); }
/**
 * Localized name/sub/goal/example of a roleplay scene.
 * * @param {object} sc - SCENES record (or null)
 * * @param {string} field - 'name' | 'sub' | 'ai' | 'you' | 'goal' | 'ex'
 * * @returns {string}
 */
function sceneText(sc, field){ return sc ? t('scene.' + sc.id + '.' + field) : ''; }
/**
 * dir="rtl" attribute string when the target language is RTL, else empty.
 * * @returns {string}
 */
function dirAttr(){ return isRtl(S.learn) ? ' dir="rtl"' : ''; }

/* ------------------------------------------------------------------
 * Persistence
 * ------------------------------------------------------------------ */
/**
 * Persist the whole app state to localStorage.
 * * Side effect: writes LS_KEY; silently ignores quota/serialization errors.
 */
function save(){
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      cfg:S.cfg, theme:S.theme, tab:S.tab, learn:S.learn, native:S.native, level:S.level,
      rp:S.rp, story:S.story, quiz:S.quiz, vocab:S.vocab, vocabMode:S.vocabMode,
      grammar:S.grammar, grFocus:S.grFocus, grText:S.grText, known:S.known
    }));
  } catch(err) { /* localStorage full or unavailable — session still works */ }
}
// Everything is re-validated on the way in: stored JSON can be stale,
// hand-edited, or written by an older version with a different shape.
/**
 * Restore state from localStorage, re-validating every field —
 * * stored JSON can be stale, hand-edited, or from an older shape.
 */
function load(){
  let raw = null;
  try { raw = localStorage.getItem(LS_KEY); } catch(err) { return; }
  if(!raw) return;
  let d;
  try { d = JSON.parse(raw); } catch(err) { return; }
  if(!d || typeof d !== 'object') return;
  S.cfg = Object.assign({}, DEFAULT_CFG, d.cfg || {});
  S.theme = d.theme === 'dark' ? 'dark' : 'light';
  S.tab = ['roleplay','story','words','grammar'].indexOf(d.tab) >= 0 ? d.tab : 'roleplay';
  S.native = LANGS.some(l => l.id === d.native) ? d.native : S.native;
  S.learn = LANGS.some(l => l.id === d.learn) ? d.learn : S.learn;
  S.level = LEVELS[d.level] ? d.level : 'beginner';
  if(d.rp && typeof d.rp === 'object'){
    S.rp = {
      scene: typeof d.rp.scene === 'string' ? d.rp.scene : 'restaurant',
      detail: typeof d.rp.detail === 'string' ? d.rp.detail : '',
      their: typeof d.rp.their === 'string' ? d.rp.their : '',
      your: typeof d.rp.your === 'string' ? d.rp.your : '',
      turns: Array.isArray(d.rp.turns) ? d.rp.turns.filter(t => t && (t.role === 'user' || t.role === 'assistant')).map(t => ({
        role:t.role,
        text:String(t.text || ''),
        translation:String(t.translation || ''),
        hint:String(t.hint || ''),
        glossary:Array.isArray(t.glossary) ? t.glossary.filter(g => g && g.word) : [],
        corrections:Array.isArray(t.corrections) ? t.corrections.filter(c => c && (c.better || c.said)) : []
      })) : [],
      sceneName: typeof d.rp.sceneName === 'string' ? d.rp.sceneName : '',
      goal: typeof d.rp.goal === 'string' ? d.rp.goal : ''
    };
  }
  S.story = d.story && typeof d.story === 'object' ? d.story : null;
  S.quiz = d.quiz && typeof d.quiz === 'object' ? d.quiz : {};
  S.vocab = d.vocab && typeof d.vocab === 'object' ? d.vocab : null;
  S.vocabMode = d.vocabMode === 'cards' ? 'cards' : 'list';
  S.grammar = d.grammar && typeof d.grammar === 'object' ? d.grammar : null;
  S.grFocus = FOCUS.some(f => f.id === d.grFocus) ? d.grFocus : 'tenses';
  S.grText = typeof d.grText === 'string' ? d.grText : '';
  S.known = d.known && typeof d.known === 'object' ? d.known : {};
}

/* ------------------------------------------------------------------
 * Endpoint
 * ------------------------------------------------------------------ */
// Accepts a bare host, a /v1 base, or a full .../chat/completions URL —
// users paste whatever their provider's docs show them.
/**
 * Normalize a user-pasted base URL into a .../chat/completions endpoint.
 * * Accepts bare host, /v1 base, or full path; returns '' for empty input.
 * * @param {string} raw - configured baseUrl
 * * @returns {string} absolute completions URL
 */
function resolveEndpoint(raw){
  let u = String(raw || '').trim().replace(/\s+/g, '');
  if(!u) return '';
  u = u.replace(/\/+$/, '');
  if(/\/chat\/completions$/i.test(u)) return u;
  if(/\/v\d+[a-z0-9]*$/i.test(u)) return u + '/chat/completions';
  return u + '/v1/chat/completions';
}
/**
 * Build request headers: JSON content type plus Bearer auth when a key is set.
 * * @param {object} cfg - settings record
 * * @returns {object} headers map
 */
function authHeaders(cfg){
  const h = { 'Content-Type':'application/json' };
  if(cfg.apiKey && cfg.apiKey.trim()) h.Authorization = 'Bearer ' + cfg.apiKey.trim();
  return h;
}
/**
 * Whether an endpoint and model are both configured.
 * * @returns {boolean}
 */
function aiReady(){ return !!(S.cfg.baseUrl && S.cfg.model); }
/**
 * Map an error to a user-facing message; TypeError means CORS/network failure.
 * * @param {*} err
 * * @returns {string} localized message
 */
function describeError(err){
  if(err instanceof TypeError) return t('err.cors');
  return (err && err.message) || t('err.generic');
}

/**
 * POST a chat completion to the configured endpoint.
 * * @param {Array} messages - OpenAI-style message list
 * * @param {object} [opts] - {cfg, maxTokens}
 * * @returns {Promise<string>} assistant message content
 * * @throws {Error} localized errors for no endpoint/model, HTTP failure, bad JSON, empty reply
 */
async function chat(messages, opts){
  opts = opts || {};
  const cfg = opts.cfg || S.cfg;
  const url = resolveEndpoint(cfg.baseUrl);
  if(!url) throw new Error(t('err.noEndpoint'));
  if(!cfg.model) throw new Error(t('err.noModel'));
  const body = {
    model: cfg.model, messages,
    temperature: Number(cfg.temperature),
    max_tokens: opts.maxTokens || 1400,
    stream: false
  };
  let res;
  try {
    res = await fetch(url, { method:'POST', headers:authHeaders(cfg), body:JSON.stringify(body) });
  } catch(err) { throw new Error(describeError(err)); }

  if(!res.ok){
    let detail = '';
    try {
      const txt = await res.text();
      try {
        const j = JSON.parse(txt);
        detail = (j && j.error && (j.error.message || j.error)) || j.message || '';
      } catch(e) { detail = txt; }
    } catch(e) {}
    throw new Error(t('err.reqFail', { status:res.status }) + (detail ? ': ' + String(detail).slice(0, 220) : ''));
  }

  let data;
  try { data = await res.json(); }
  catch(e) { throw new Error(t('err.notJson')); }

  const msg = data && data.choices && data.choices[0] && data.choices[0].message;
  let content = msg ? msg.content : '';
  // Some endpoints return content as an array of parts rather than a string.
  if(Array.isArray(content)) content = content.map(c => (c && (c.text || c.content)) || '').join('');
  content = String(content || '');
  if(!content.trim()) throw new Error(t('err.empty'));
  return content;
}

// Models wrap JSON in fences and preamble — strip those, then take the
// outermost { ... } span instead of trusting the whole reply.
/**
 * Extract a JSON object from a model reply, tolerating markdown fences
 * * and surrounding prose by slicing the outermost { ... } span.
 * * @param {string} text - raw model output
 * * @returns {object} parsed JSON
 * * @throws {Error} 'no json' when no object braces are present
 */
function parseJson(text){
  let s = String(text || '').trim();
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '');
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  if(a < 0 || b <= a) throw new Error('no json');
  return JSON.parse(s.slice(a, b + 1));
}

// One retry with an explicit JSON-only nudge — the cheap fix for chatty models.
/**
 * chat() + parseJson() with one retry that appends a JSON-only instruction
 * * when the first reply is unparseable.
 * * @param {Array} messages
 * * @param {object} [opts]
 * * @returns {Promise<object>} parsed JSON
 * * @throws {Error} when both attempts fail to produce JSON
 */
async function askJson(messages, opts){
  for(let attempt = 0; attempt < 2; attempt++){
    const msgs = attempt === 0 ? messages : messages.concat([{
      role:'user',
      content:'Important: reply with ONLY a valid JSON object. No prose outside it, no markdown fences, no trailing commas.'
    }]);
    const out = await chat(msgs, opts);
    try { return parseJson(out); }
    catch(e) { /* unparseable — askJson retries once with a JSON-only nudge */ }
  }
  throw new Error('The model did not return usable JSON. Try again, or pick a stronger model in settings.');
}

/* ------------------------------------------------------------------
 * Prompt context
 * ------------------------------------------------------------------ */
/**
 * Shared prompt preamble: target language, learner level, native language.
 * * @returns {string} multi-line context block for prompts
 */
function ctx(){
  return 'TARGET LANGUAGE: ' + langName(S.learn) + ' (' + langOf(S.learn).code + ').\n' +
         'LEARNER LEVEL: ' + levelLabel() + '. ' + levelHint() + '\n' +
         'LEARNER NATIVE LANGUAGE: ' + langName(S.native) + '. Write all translations, notes and explanations in ' + langName(S.native) + '.\n';
}

/* ------------------------------------------------------------------
 * Speech out — browser voices, ranked per language
 * ------------------------------------------------------------------ */
const TTS = { voice:null, lang:'' };
// Amazon/Apple novelty voices ("Jorge", "Grandma", …) that pass the language
// filter but sound absurd for language practice — blacklist them outright.
const TTS_JUNK = /(albert|bad news|bells|boing|bubbles|cellos|wobble|zarvox|trinoids|whisper|jester|organ|superstar|grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed|junior|ralph|kathy|fred|bahh|hysterical|good news|pipe organ|deranged|wobble)/i;

// Score candidates: exact locale > neural/premium names > vendor > local.
// Junk names were already filtered; sort is stable so ties keep OS order.
/**
 * Score and sort the browser's voices for the current target language.
 * * Exact locale, neural/premium names and vendor voices score higher; novelty
 * * voices are blacklisted. Stable sort keeps OS order on ties.
 * * @returns {Array<SpeechSynthesisVoice>} best-first voice list
 */
function rankVoices(){
  const base = langOf(S.learn).code.split('-')[0].toLowerCase();
  const exact = langOf(S.learn).code.toLowerCase();
  const list = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  return list
    .filter(v => String(v.lang || '').toLowerCase().replace('_', '-').startsWith(base))
    .map(v => {
      const name = v.name || '';
      let score = 0;
      if(String(v.lang || '').toLowerCase().replace('_', '-') === exact) score += 6;
      if(/natural|neural|premium|enhanced|siri|google/i.test(name)) score += 5;
      if(/microsoft|apple|samsung/i.test(name)) score += 2;
      if(v.localService) score += 1;
      if(TTS_JUNK.test(name)) score -= 20;
      return { v, score };
    })
    .filter(x => x.score > -10)
    .sort((a, b) => b.score - a.score)
    .map(x => x.v);
}

// Cache the pick per target language; cleared when S.learn changes.
/**
 * Return the best voice for S.learn, cached per language.
 * * Cache is cleared on language change and when the OS voice list updates.
 * * @returns {SpeechSynthesisVoice|null}
 */
function pickVoice(){
  if(TTS.voice && TTS.lang === S.learn) return TTS.voice;
  const list = rankVoices();
  TTS.voice = list[0] || null;
  TTS.lang = S.learn;
  return TTS.voice;
}

// Long utterances get truncated or dropped by some speech engines, so keep
// each chunk under ~200 chars, split on sentence ends where possible.
/**
 * Split text into speakable chunks under ~200 chars on sentence boundaries —
 * * longer utterances get truncated or dropped by some speech engines.
 * * @param {string} text
 * * @returns {string[]} chunks
 */
function splitForSpeech(text){
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if(!clean) return [];
  if(clean.length <= 180) return [clean];
  const bits = clean.match(/[^.!?。！？…]+[.!?。！？…]*/g) || [clean];
  const out = [];
  let buf = '';
  bits.forEach(b => {
    if((buf + b).length > 180 && buf){ out.push(buf.trim()); buf = ''; }
    buf += b;
  });
  if(buf.trim()) out.push(buf.trim());
  return out;
}

/**
 * Cancel any ongoing speech synthesis and clear the speaking state.
 */
function stopSpeech(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  document.body.classList.remove('speaking');
}

/**
 * Speak text aloud in the target language using the ranked voice.
 * * @param {string} text - text to speak
 * * @param {object} [opts] - {rate, pitch} overrides; rate defaults by level
 */
function speak(text, opts){
  opts = opts || {};
  if(!window.speechSynthesis) { toast(t('toast.noVoices')); return; }
  stopSpeech();
  const chunks = splitForSpeech(text);
  if(!chunks.length) return;
  const voice = pickVoice();
  // Pace doubles as teaching: slower for beginners, brisker for advanced.
  const rate = opts.rate || (S.level === 'beginner' ? 0.9 : S.level === 'advanced' ? 1.02 : 0.96);
  chunks.forEach((chunk, i) => {
    const u = new SpeechSynthesisUtterance(chunk);
    u.lang = langOf(S.learn).code;
    if(voice) u.voice = voice;
    u.rate = rate;
    u.pitch = opts.pitch || 1;
    if(i === chunks.length - 1) u.onend = () => document.body.classList.remove('speaking');
    document.body.classList.add('speaking');
    speechSynthesis.speak(u);
  });
}

/* ------------------------------------------------------------------
 * Glossary wrapping + popover
 * ------------------------------------------------------------------ */
/**
 * Build a lowercased word → {word, native, note} lookup from a glossary array.
 * * @param {Array} list - glossary entries
 * * @returns {object} map keyed by lowercase word
 */
function glossaryMap(list){
  const map = {};
  (Array.isArray(list) ? list : []).forEach(g => {
    if(!g) return;
    const word = String(g.word || '').trim();
    if(!word) return;
    map[word.toLowerCase()] = { word, native:String(g.native || ''), note:String(g.note || '') };
  });
  return map;
}

// Wrap known terms in the raw text so they can be hovered. Non-terms are
// escaped as they are emitted, so the result is safe HTML.
/**
 * Return HTML with glossary terms wrapped in hoverable .w spans.
 * * Non-term text is escaped as emitted, so output is safe HTML. CJK runs have
 * * no spaces, so unmatched runs are peeled character-by-character for terms.
 * * @param {string} raw - source text
 * * @param {object} map - glossaryMap() result
 * * @returns {string} HTML
 */
function wrapWords(raw, map){
  const text = String(raw == null ? '' : raw);
  const keys = Object.keys(map);
  if(!keys.length) return esc(text);
  const re = /[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu;
  let out = '';
  let last = 0;
  let m;
  while((m = re.exec(text))){
    out += esc(text.slice(last, m.index));
    const run = m[0];
    const lower = run.toLowerCase();
    if(map[lower]){
      out += wrapOne(run, map[lower]);
    } else {
      // CJK runs have no spaces: peel off any glossary term inside the run.
      let rest = run;
      let buf = '';
      let guard = 0;
      while(rest && guard++ < 60){
        const hit = keys
          .filter(k => k.length > 1 && rest.toLowerCase().startsWith(k))
          .sort((a, b) => b.length - a.length)[0];
        if(hit){
          buf += wrapOne(rest.slice(0, hit.length), map[hit]);
          rest = rest.slice(hit.length);
        } else {
          buf += esc(rest.charAt(0));
          rest = rest.slice(1);
        }
      }
      out += buf;
    }
    last = m.index + run.length;
  }
  out += esc(text.slice(last));
  return out;
}
/**
 * Wrap a single word in a .w span carrying its gloss as data attributes.
 * * @param {string} word - surface form to display
 * * @param {object} entry - glossary entry
 * * @returns {string} HTML span
 */
function wrapOne(word, entry){
  return '<span class="w" tabindex="0" data-native="' + esc(entry.native) + '" data-note="' + esc(entry.note) + '">' + esc(word) + '</span>';
}

const POP = { el:null, timer:0 };
/**
 * Position and fill the word-meaning popover for a hovered .w element.
 * * Flips below the word when there is no room above; clamps to viewport.
 * * @param {Element} el - the .w span
 */
function showPop(el){
  const pop = POP.el || (POP.el = $('#wordPop'));
  const native = el.dataset.native || '';
  const note = el.dataset.note || '';
  pop.innerHTML = '<b>' + esc(el.textContent) + '</b>' +
    (native ? '<span>' + esc(native) + '</span>' : '') +
    (note ? '<em>' + esc(note) + '</em>' : '');
  pop.hidden = false;
  const r = el.getBoundingClientRect();
  const p = pop.getBoundingClientRect();
  let left = r.left + r.width / 2 - p.width / 2;
  left = Math.max(8, Math.min(window.innerWidth - p.width - 8, left));
  let top = r.top - p.height - 9;
  if(top < 8) top = r.bottom + 9;
  pop.style.left = Math.round(left) + 'px';
  pop.style.top = Math.round(top) + 'px';
}
// Small hide delay so the pointer can travel from the word into the popover.
/**
 * Hide the popover after a 90 ms grace delay so the pointer can travel
 * * from the word into the popover without it vanishing.
 */
function hidePop(){
  clearTimeout(POP.timer);
  POP.timer = setTimeout(() => {
    if(POP.el) POP.el.hidden = true;
  }, 90);
}

/* ------------------------------------------------------------------
 * Dictation — on-device Whisper (transformers.js)
 * ------------------------------------------------------------------ */
const ASR = {
  MODELS: ['onnx-community/whisper-base', 'onnx-community/whisper-small'],
  // Pinned: the pipeline API shifted between minor versions.
  TRANSFORMERS_URL: 'https://esm.sh/@huggingface/transformers@4.3.2',
  SR: 16000,
  transformers: null,
  transcriber: null,
  promise: null,
  status: 'idle',
  progress: 0,
  chunks: [],
  recorder: null,
  stream: null,
  timer: 0,
  startedAt: 0,
  target: null,
  // Auto-stop cap — past this, dictations are usually abandoned or accidental.
  MAX_MS: 30000
};

/**
 * Reflect ASR state (idle/loading/ready/recording/transcribing) onto
 * * both mic buttons and their status notes.
 */
function asrPaint(){
  const rec = !!ASR.recorder;
  [['roleplay', $('#rpMic'), $('#rpMicNote')], ['grammar', $('#grMic'), $('#grMicNote')]].forEach(([which, b, n]) => {
    if(!b || !n) return;
    const active = ASR.target === which;
    b.classList.toggle('rec', rec && active);
    b.classList.toggle('loading', active && ASR.status === 'loading' && !rec);
    b.setAttribute('aria-pressed', rec && active ? 'true' : 'false');
    if(!active) { n.hidden = ASR.status === 'idle'; if(!active) n.textContent = ASR.status === 'ready' ? t('asr.voiceReady') : (ASR.status === 'loading' ? t('asr.modelCached') : ''); return; }
    let msg = '';
    if(rec) msg = t('asr.listening', { s:Math.floor((Date.now() - ASR.startedAt) / 1000) });
    else if(ASR.status === 'loading') msg = t('asr.downloading', { p:(ASR.progress || 0) });
    else if(ASR.status === 'transcribing') msg = t('asr.transcribing');
    else if(ASR.status === 'ready') msg = t('asr.voiceReady');
    else if(ASR.status === 'error') msg = t('asr.modelErr');
    else msg = t('asr.idle');
    n.hidden = false;
    n.textContent = msg;
  });
}

/**
 * Choose the Whisper runtime device: WebGPU when an adapter exists,
 * * else wasm.
 * * @returns {Promise<string>} 'webgpu' | 'wasm'
 */
async function pickDevice(){
  try {
    if(navigator.gpu){
      const a = await navigator.gpu.requestAdapter();
      if(a) return 'webgpu';
    }
  } catch(e) {}
  return 'wasm';
}

/**
 * Load the Whisper transcription pipeline once, memoized via ASR.promise.
 * * Tries model+device combos in fallback order (WebGPU fp16 → wasm q8 →
 * * smaller model). Returns false on failure; ASR.status tracks progress.
 * * @returns {Promise<boolean>} whether a transcriber is ready
 */
function ensureModel(){
  if(ASR.transcriber) return Promise.resolve(true);
  if(ASR.promise) return ASR.promise;
  ASR.promise = (async () => {
    ASR.status = 'loading';
    ASR.progress = 0;
    asrPaint();
    try {
      if(!ASR.transformers) ASR.transformers = await import(ASR.TRANSFORMERS_URL);
      const { pipeline } = ASR.transformers;
      const device = await pickDevice();
      const onProgress = p => {
        if(p && p.status === 'progress' && typeof p.progress === 'number'){
          ASR.progress = Math.max(1, Math.min(99, Math.round(p.progress)));
          asrPaint();
        }
      };
      // Fallback chain: preferred model+device → same model on wasm →
      // smaller model. fp16 on WebGPU is fastest; q8 keeps wasm memory sane.
      const plan = [
        { model:ASR.MODELS[0], device, dtype: device === 'webgpu' ? 'fp16' : 'q8' },
        { model:ASR.MODELS[0], device:'wasm', dtype:'q8' },
        { model:ASR.MODELS[1], device:'wasm', dtype:'q8' }
      ];
      let lastErr = null;
      for(const p of plan){
        try {
          ASR.transcriber = await pipeline('automatic-speech-recognition', p.model, {
            device:p.device, dtype:p.dtype, progress_callback:onProgress
          });
          ASR.status = 'ready';
          ASR.progress = 100;
          asrPaint();
          return true;
        } catch(err) { lastErr = err; }
      }
      throw lastErr || new Error('speech model unavailable');
    } catch(err) {
      console.warn('lingo: speech model failed', err);
      ASR.status = 'error';
      ASR.promise = null;
      asrPaint();
      return false;
    }
  })();
  return ASR.promise;
}

// Prefer OfflineAudioContext for decoding — it needs no live output stream
// and works even when a real AudioContext is suspended by autoplay policy.
/**
 * Decode an audio blob to an AudioBuffer.
 * * Prefers OfflineAudioContext — no output stream needed, works while a real
 * * AudioContext is suspended by autoplay policy.
 * * @param {Blob} blob
 * * @returns {Promise<AudioBuffer>}
 */
async function decodeToBuffer(blob){
  const bytes = await blob.arrayBuffer();
  try {
    const off = new OfflineAudioContext(1, 1, 44100);
    return await off.decodeAudioData(bytes);
  } catch(e) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    try { return await ctx.decodeAudioData(bytes); }
    finally { ctx.close().catch(() => {}); }
  }
}
// OfflineAudioContext doubles as a resampler: render the buffer at 16 kHz mono.
/**
 * Resample an AudioBuffer to 16 kHz mono Float32Array for Whisper.
 * * OfflineAudioContext doubles as the resampler.
 * * @param {AudioBuffer} buffer
 * * @returns {Promise<Float32Array>} channel 0 PCM
 */
async function resample16k(buffer){
  const frames = Math.max(1, Math.ceil(buffer.duration * ASR.SR));
  const off = new OfflineAudioContext(1, frames, ASR.SR);
  const src = off.createBufferSource();
  src.buffer = buffer;
  src.connect(off.destination);
  src.start();
  const rendered = await off.startRendering();
  return rendered.getChannelData(0);
}
/**
 * Full dictation pipeline: decode → resample → Whisper → trimmed text.
 * * @param {Blob} blob - recorded audio
 * * @returns {Promise<string>} transcription (may be empty)
 */
async function transcribeBlob(blob){
  const buffer = await decodeToBuffer(blob);
  if(!buffer || !buffer.length) throw new Error('empty audio');
  const pcm = await resample16k(buffer);
  // Whisper wants full names for CJK; other ISO ids pass through as-is.
  const out = await ASR.transcriber(pcm, {
    chunk_length_s:30, stride_length_s:5, task:'transcribe',
    language: S.learn === 'zh' ? 'chinese' : S.learn === 'ja' ? 'japanese' : S.learn === 'ko' ? 'korean' : S.learn
  });
  return String((out && out.text) || '').trim();
}
/**
 * First MediaRecorder mime type the browser supports, Opus preferred
 * * for quality/size; empty string lets the browser choose.
 * * @returns {string}
 */
function pickMime(){
  const c = ['audio/webm;codecs=opus','audio/webm','audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/ogg;codecs=opus'];
  return c.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}
/**
 * Stop all microphone tracks and clear ASR.stream.
 */
function releaseStream(){
  if(ASR.stream) ASR.stream.getTracks().forEach(tr => { try { tr.stop(); } catch(e) {} });
  ASR.stream = null;
}
/**
 * Interval tick while recording: enforces the MAX_MS auto-stop cap
 * * and repaints the elapsed-seconds label.
 */
function asrTick(){
  if(!ASR.recorder) return;
  if(Date.now() - ASR.startedAt > ASR.MAX_MS){ stopRec(); return; }
  asrPaint();
}
/**
 * Start dictation: open the mic, pick a mime, begin a MediaRecorder.
 * * Model download starts in parallel so it is warm by transcription time.
 * * @param {string} target - 'roleplay' | 'grammar' — where text gets appended
 */
async function startRec(target){
  if(ASR.recorder){ stopRec(); return; }
  if(!navigator.mediaDevices || !window.MediaRecorder){
    toast(t('toast.noRec'));
    return;
  }
  ASR.target = target;
  try {
    ASR.stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true, channelCount:1 } });
  } catch(err) {
    toast(t('toast.micBlocked'));
    return;
  }
  ensureModel();
  const mime = pickMime();
  try { ASR.recorder = new MediaRecorder(ASR.stream, mime ? { mimeType:mime } : undefined); }
  catch(err) { ASR.recorder = null; releaseStream(); toast(t('toast.recUnsupported')); return; }

  ASR.chunks = [];
  ASR.recorder.ondataavailable = e => { if(e.data && e.data.size) ASR.chunks.push(e.data); };
  ASR.recorder.onstop = () => { onRecStop().catch(err => console.warn('lingo: transcribe failed', err)); };
  try { ASR.recorder.start(); }
  catch(err) { ASR.recorder = null; releaseStream(); toast(t('toast.recFail')); return; }
  ASR.startedAt = Date.now();
  // 500 ms tick drives the elapsed-seconds label and the auto-stop cap.
  ASR.timer = setInterval(asrTick, 500);
  asrPaint();
}
/**
 * Stop the MediaRecorder; onstop fires onRecStop() to transcribe.
 */
function stopRec(){
  if(!ASR.recorder) return;
  const rec = ASR.recorder;
  ASR.recorder = null;
  clearInterval(ASR.timer);
  ASR.timer = 0;
  try { rec.stop(); } catch(e) {}
  asrPaint();
}
/**
 * Assemble recorded chunks into a Blob, transcribe, and append the
 * * result to the target input (never auto-sends). Skips clips under ~2 KB.
 * * Side effects: toasts, input value, ASR.status.
 */
async function onRecStop(){
  const type = (ASR.chunks.length && ASR.chunks[0].type) || 'audio/webm';
  const blob = new Blob(ASR.chunks, { type });
  ASR.chunks = [];
  releaseStream();
  const target = ASR.target;
  // Under ~2 KB is a stray click or pure silence — skip the transcription.
  if(blob.size < 2000){
    toast(t('toast.tooShort'));
    asrPaint();
    return;
  }
  const ready = await ensureModel();
  if(!ready){ toast(t('asr.modelErr')); return; }
  ASR.status = 'transcribing';
  asrPaint();
  let text = '';
  try {
    text = await transcribeBlob(blob);
  } catch(err) {
    console.warn('lingo: transcription failed', err);
    toast(t('toast.noTranscribe'));
  }
  ASR.status = ASR.transcriber ? 'ready' : 'idle';
  asrPaint();
  if(!text) return;
  if(target === 'grammar'){
    const el = $('#grText');
    el.value = (el.value.trim() ? el.value.replace(/\s+$/, '') + ' ' : '') + text;
    saveGrammarInput();
    toast(t('toast.added', { text:text.slice(0, 80) }));
  } else {
    const el = $('#rpInput');
    el.value = (el.value.trim() ? el.value.replace(/\s+$/, '') + ' ' : '') + text;
    grow(el);
    toast(t('toast.heard', { text:text.slice(0, 80) }));
  }
}

/* ------------------------------------------------------------------
 * Roleplay
 * ------------------------------------------------------------------ */
/**
 * Find a SCENES record by id, falling back to the first scene.
 * * @param {string} id
 * * @returns {object}
 */
function sceneById(id){ return SCENES.find(s => s.id === id) || SCENES[0]; }

/**
 * Rebuild the scene-picker buttons, marking the active scene.
 */
function renderScenes(){
  $('#scenes').innerHTML = SCENES.map(s => (
    '<button type="button" class="scene' + (S.rp.scene === s.id ? ' on' : '') + '" data-scene="' + s.id + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' + (SCENE_ICON[s.icon] || SCENE_ICON.plate) + '</svg>' +
      '<b>' + esc(sceneText(s, 'name')) + '</b><small>' + esc(sceneText(s, 'sub')) + '</small>' +
    '</button>'
  )).join('') +
  '<button type="button" class="scene' + (S.rp.scene === 'custom' ? ' on' : '') + '" data-scene="custom">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' +
    '<b>' + esc(t('scene.custom.name')) + '</b><small>' + esc(t('scene.custom.sub')) + '</small>' +
  '</button>';
}

/**
 * Update the roleplay field placeholders to match the selected
 * * scene's example details (or custom-scene prompts).
 */
function syncRolePlaceholders(){
  const sc = S.rp.scene === 'custom' ? null : sceneById(S.rp.scene);
  $('#rpDetail').placeholder = sc ? sceneText(sc, 'ex') : t('rp.detailPhCustom');
  $('#rpTheirRole').placeholder = sc ? sceneText(sc, 'ai') : t('rp.theirPhCustom');
  $('#rpYourRole').placeholder = sc ? sceneText(sc, 'you') : t('rp.yourPhCustom');
}

/**
 * Build the system+user messages that open a roleplay scene.
 * * @returns {Array} OpenAI-style messages requesting the first in-character line
 */
function rpSetupPrompt(){
  const sc = S.rp.scene === 'custom' ? null : sceneById(S.rp.scene);
  const lines = [ctx()];
  lines.push('ROLEPLAY SCENE: ' + (S.rp.detail.trim() || (sc ? sc.name + ' — ' + sc.sub : 'a scene the learner chooses')));
  lines.push('YOU PLAY: ' + (S.rp.their.trim() || (sc ? sc.ai : 'a local person')));
  lines.push('THE LEARNER PLAYS: ' + (S.rp.your.trim() || (sc ? sc.you : 'a visitor')));
  lines.push('SCENE GOAL: ' + (sc ? sc.goal : 'get through the interaction naturally'));
  lines.push('');
  lines.push('Open the scene with your first line in ' + langName(S.learn) + ', in character, one or two short sentences, suited to a ' + levelLabel() + ' learner.');
  lines.push('Reply with JSON only:');
  lines.push('{"reply":"your line in ' + langName(S.learn) + '","translation":"its meaning in ' + langName(S.native) + '","glossary":[{"word":"a word from the line","native":"meaning in ' + langName(S.native) + '","note":"short nuance"}],"corrections":[],"hint":"one short nudge in ' + langName(S.native) + ' about what the learner could say"}');
  return [
    { role:'system', content:'You are a native ' + langName(S.learn) + ' speaker and a patient language tutor. In roleplay you stay in character, never mention being an AI, and never switch out of ' + langName(S.learn) + ' inside "reply". Feedback goes in the other fields.' },
    { role:'user', content:lines.join('\n') }
  ];
}

/**
 * Build messages for the next roleplay turn: full conversation
 * * history plus the JSON schema for reply/translation/glossary/corrections/hint.
 * * @returns {Array} OpenAI-style messages
 */
function rpTurnPrompt(){
  const sc = S.rp.scene === 'custom' ? null : sceneById(S.rp.scene);
  const turns = S.rp.turns;
  const last = turns[turns.length - 1];
  const history = turns.map(t => (t.role === 'assistant' ? 'You' : 'Learner') + ': ' + t.text).join('\n');
  const lines = [ctx()];
  lines.push('ROLEPLAY SCENE: ' + (S.rp.detail.trim() || (sc ? sc.name + ' — ' + sc.sub : 'your own scene')));
  lines.push('YOU PLAY: ' + (S.rp.their.trim() || (sc ? sc.ai : 'a local person')));
  lines.push('THE LEARNER PLAYS: ' + (S.rp.your.trim() || (sc ? sc.you : 'a visitor')));
  lines.push('');
  lines.push('CONVERSATION SO FAR:');
  lines.push(history);
  lines.push('');
  lines.push('Reply to the learner\'s last line in character, in ' + langName(S.learn) + ', 1–3 short sentences, at ' + levelLabel() + ' level.');
  lines.push('Also correct that last line: only real mistakes, not style preferences. If it was correct, return an empty corrections array.');
  lines.push('Reply with JSON only:');
  lines.push('{"reply":"your next line in ' + langName(S.learn) + '","translation":"meaning in ' + langName(S.native) + '","glossary":[{"word":"","native":"","note":""}],"corrections":[{"said":"what they wrote","better":"the natural fix","why":"why, in ' + langName(S.native) + ', max 18 words"}],"hint":"one short nudge in ' + langName(S.native) + ' for their next line"}');
  lines.push('Keep glossary to the 1–3 hardest words in your reply. Never put corrections, translations or English inside "reply".');
  return [
    { role:'system', content:'You are a native ' + langName(S.learn) + ' speaker role-playing with a ' + levelLabel() + ' learner. Stay in character, adapt your vocabulary and speed to their level, and keep the scene moving. You are also their tutor, but your teaching goes only in the JSON fields.' },
    { role:'user', content:lines.join('\n') }
  ];
}

/**
 * Begin a roleplay: reset turns, ask the AI for the opening line,
 * * render the room. Guarded by S.busy and needSetup().
 */
async function rpStart(){
  if(S.busy) return;
  if(needSetup()) return;
  const btn = $('#rpStart');
  S.busy = 'rp';
  setBusy(btn, true);
  try {
    S.rp.turns = [];
    const sc = S.rp.scene === 'custom' ? null : sceneById(S.rp.scene);
    S.rp.sceneName = sc ? sceneText(sc, 'name') : (S.rp.detail.trim() || t('rp.yourScene'));
    S.rp.goal = sc ? sceneText(sc, 'goal') : t('rp.improv');
    const data = await askJson(rpSetupPrompt(), { maxTokens:700 });
    pushAssistant(data);
    renderRp();
    save();
  } catch(err) {
    toast(describeError(err));
  } finally {
    S.busy = '';
    setBusy(btn, false);
  }
}

/**
 * Append an assistant turn to S.rp.turns from parsed AI JSON,
 * * keeping only the fields the UI renders.
 */
function pushAssistant(data){
  S.rp.turns.push({
    role:'assistant',
    text:String(data.reply || ''),
    translation:String(data.translation || ''),
    hint:String(data.hint || ''),
    glossary:Array.isArray(data.glossary) ? data.glossary.filter(g => g && g.word) : [],
    corrections:[]
  });
}

/**
 * Send the learner's typed/dictated line: push it, request the AI
 * * reply, attach corrections to their turn, render and persist.
 */
async function rpSend(){
  if(S.busy) return;
  const input = $('#rpInput');
  const text = input.value.trim();
  if(!text){ input.focus(); return; }
  if(needSetup()) return;

  input.value = '';
  grow(input);
  S.rp.turns.push({ role:'user', text, translation:'', glossary:[], corrections:[], hint:'' });
  renderRp();
  scrollChat();

  const btn = $('#rpSend');
  S.busy = 'rp';
  setBusy(btn, true);
  try {
    const data = await askJson(rpTurnPrompt(), { maxTokens:800 });
    const fix = Array.isArray(data.corrections)
      ? data.corrections.filter(c => c && (c.better || c.said)).map(c => ({
          said:String(c.said || text),
          better:String(c.better || ''),
          why:String(c.why || '')
        }))
      : [];
    const mine = S.rp.turns.filter(t => t.role === 'user').pop();
    if(mine) mine.corrections = fix;
    pushAssistant(data);
    renderRp();
    scrollChat();
    save();
    const lastAi = S.rp.turns[S.rp.turns.length - 1];
    if(lastAi && lastAi.text) speak(lastAi.text);
  } catch(err) {
    toast(describeError(err));
  } finally {
    S.busy = '';
    setBusy(btn, false);
  }
}

/**
 * Render the roleplay room: setup form vs chat, bubbles with
 * * glossary-wrapped text, tool buttons, revealable translations.
 */
function renderRp(){
  const has = S.rp.turns.length > 0;
  $('#rpSetup').hidden = has;
  $('#rpRoom').hidden = !has;
  $('#rpSceneName').textContent = S.rp.sceneName || t('tab.roleplay');
  $('#rpSceneGoal').textContent = S.rp.goal || '';
  if(!has) return;
  const chat = $('#rpChat');
  chat.innerHTML = S.rp.turns.map((turn, i) => {
    if(turn.role === 'user'){
      return '<div class="bubble me" style="align-self:flex-end"><span class="who">' + esc(t('rp.you')) + '</span><p class="txt"' + dirAttr() + '>' + esc(turn.text) + '</p></div>' +
        (turn.corrections && turn.corrections.length ? renderCorrections(turn.corrections) : '');
    }
    const map = glossaryMap(turn.glossary);
    return '<div class="bubble ai"><span class="who">' + esc(langName(S.learn)) + '</span>' +
      '<div class="txt"' + dirAttr() + '>' + wrapWords(turn.text, map) + '</div>' +
      '<div class="rowTools">' +
        '<button type="button" data-speak="' + i + '">' + esc(t('rp.listen')) + '</button>' +
        (turn.translation ? '<button type="button" data-reveal="' + i + '">' + esc(t('rp.translate')) + '</button>' : '') +
        '<button type="button" data-slow="' + i + '">' + esc(t('rp.slowly')) + '</button>' +
      '</div>' +
      (turn.translation ? '<p class="tr"' + dirAttr() + ' hidden id="tr-' + i + '">' + esc(turn.translation) + '</p>' : '') +
      '</div>';
  }).join('');

  $('#rpHint').hidden = true;
}

/**
 * Render correction chips (said → better, why) as a coach card.
 * * @param {Array} list - correction records
 * * @returns {string} HTML
 */
function renderCorrections(list){
  return '<div class="coach"><b>' + esc(t('gr.correction')) + '</b>' + list.map(c => (
    '<span class="fix"><s>' + esc(c.said) + '</s> → <em>' + esc(c.better) + '</em></span>' +
    (c.why ? '<span class="why">' + esc(c.why) + '</span>' : '')
  )).join('') + '</div>';
}

// Center the newest turn — bottom-aligning jumps too much when a correction
// card is taller than the visible slice.
/**
 * Scroll the newest turn into view, centered so tall correction
 * * cards still fit on screen.
 */
function scrollChat(){
  const last = $('#rpChat').lastElementChild;
  if(last && last.scrollIntoView) last.scrollIntoView({ behavior:'smooth', block:'center' });
}

/* ------------------------------------------------------------------
 * Stories + quiz
 * ------------------------------------------------------------------ */
/**
 * Request a graded story + glossary + quiz from the AI and store
 * * it in S.story. Guarded by S.busy and needSetup().
 */
async function makeStory(){
  if(S.busy) return;
  if(needSetup()) return;
  const btn = $('#storyBtn');
  S.busy = 'story';
  setBusy(btn, true);
  try {
    const type = $('#storyType').value;
    const words = Number($('#storyLength').value) || 220;
    const topic = $('#storyTopic').value.trim();
    const weave = $('#storyNewWords').value.trim();
    const lines = [ctx()];
    lines.push('FORMAT: ' + type + '.');
    lines.push('TARGET LENGTH: the "text" field must be ' + words + ' words, counting only the story — not the glossary, quiz or translation. Stay within ' + Math.round(words * 0.9) + '–' + Math.round(words * 1.15) + ' words. Do not finish early.');
    if(topic) lines.push('TOPIC: ' + topic + '.');
    if(weave) lines.push('WEAVE IN THESE WORDS NATURALLY: ' + weave + '.');
    lines.push('');
    lines.push('Write it entirely in ' + langName(S.learn) + ', at ' + levelLabel() + ' level, with a clear beginning and end.');
    lines.push('Then a glossary of 6–10 words or short phrases taken word-for-word from the text that a ' + levelLabel() + ' learner might not know.');
    lines.push('Then 5 multiple-choice questions in ' + langName(S.native) + ' testing comprehension and the glossary; include at least two fill-in-the-blank questions quoting the text with ____ in place of the word.');
    lines.push('Reply with JSON only:');
    lines.push('{"title":"in ' + langName(S.learn) + '","text":"in ' + langName(S.learn) + ', paragraphs separated by \\n\\n","translation":"full translation in ' + langName(S.native) + '","glossary":[{"word":"exact form from the text","native":"meaning in ' + langName(S.native) + '","note":"nuance or usage in ' + langName(S.native) + '"}],"quiz":[{"q":"","options":["","","",""],"answer":0,"why":"in ' + langName(S.native) + '"}],"tip":"one sentence in ' + langName(S.native) + ' on what to notice"}');
    lines.push('"answer" is the 0-based index of the correct option. Exactly 4 options per question. No markdown inside the text.');
    S.story = await askJson([{ role:'system', content:'You are a ' + langName(S.learn) + ' writer and language teacher. You write natural, vivid text at the exact level asked, never textbook-bland, and your quiz questions are fair.' }, { role:'user', content:lines.join('\n') }], { maxTokens:4000 });
    S.quiz = {};
    renderStory();
    save();
    $('#storyOut').scrollIntoView({ behavior:'smooth', block:'start' });
  } catch(err) {
    toast(describeError(err));
  } finally {
    S.busy = '';
    setBusy(btn, false);
  }
}

/**
 * Render the story card: wrapped text, glossary grid, locked-answer
 * * quiz, translation toggle. Hides output when there is no story.
 */
function renderStory(){
  const d = S.story;
  const out = $('#storyOut');
  if(!d || !d.text){ out.hidden = true; return; }
  const map = glossaryMap(d.glossary);
  const paras = String(d.text).split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  let html = '<section class="card">';
  html += '<h2 class="storyTitle"' + dirAttr() + '>' + esc(d.title || t('story.defaultTitle')) + '</h2>';
  html += '<p class="storyMeta">' + esc(langName(S.learn)) + ' · ' + esc(levelLabel()) + ' · ' + t('story.wordCount', { n:paras.join(' ').split(/\s+/).length }) + '</p>';
  html += '<div class="storyText"' + dirAttr() + '>' + paras.map(p => '<p>' + wrapWords(p, map) + '</p>').join('') + '</div>';
  html += '<div class="rowTools" style="display:flex;gap:7px;flex-wrap:wrap;margin-top:14px">' +
    '<button class="btn ghost tiny" id="storySpeak" type="button">' + esc(t('story.readAloud')) + '</button>' +
    (d.translation ? '<button class="btn ghost tiny" id="storyTranslate" type="button">' + esc(t('story.showTr')) + '</button>' : '') +
    '</div>';
  if(d.translation) html += '<p class="tr" id="storyTranslation" hidden style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);font-size:13.5px;color:var(--ink-2)"' + dirAttr() + '>' + esc(d.translation) + '</p>';
  html += '</section>';

  const gloss = Array.isArray(d.glossary) ? d.glossary.filter(g => g && g.word) : [];
  if(gloss.length){
    html += '<section class="card"><h2 style="font-size:18px;margin:0 0 10px">' + esc(t('story.glossTitle')) + '</h2><div class="glossGrid">' +
      gloss.map(g => '<div class="gRow"><b>' + esc(g.word) + '</b> · <span class="nat">' + esc(g.native) + '</span>' +
        (g.note ? '<p>' + esc(g.note) + '</p>' : '') + '</div>').join('') + '</div></section>';
  }

  const quiz = Array.isArray(d.quiz) ? d.quiz.filter(q => q && q.q) : [];
  if(quiz.length){
    html += '<section class="card"><h2 style="font-size:18px;margin:0 0 4px">' + esc(t('story.quizTitle')) + '</h2><p class="hintLine" style="margin:0 0 12px">' + esc(t('story.quizHint', { lang:langName(S.native) })) + '</p>';
    quiz.forEach((q, qi) => {
      const opts = Array.isArray(q.options) ? q.options.slice(0, 4) : [];
      // S.quiz stores the picked option index; once set the question locks
      // (the click handler ignores repeat picks).
      const picked = S.quiz[qi];
      html += '<div class="quizQ" data-q="' + qi + '"><p>' + esc(q.q) + '</p><div class="qOpts">';
      opts.forEach((o, oi) => {
        let cls = 'qOpt';
        if(picked != null){
          if(oi === Number(q.answer)) cls += ' right';
          else if(oi === picked) cls += ' wrong';
        }
        html += '<button class="' + cls + '" type="button" data-q="' + qi + '" data-opt="' + oi + '">' + esc(o) + '</button>';
      });
      html += '</div>';
      if(picked != null && q.why) html += '<p class="qWhy">' + esc(q.why) + '</p>';
      html += '</div>';
    });
    html += '</section>';
  }

  if(d.tip) html += '<p class="hintLine" style="text-align:center">' + esc(d.tip) + '</p>';
  out.innerHTML = html;
  out.hidden = false;
}

/* ------------------------------------------------------------------
 * Vocabulary + flashcards
 * ------------------------------------------------------------------ */
/**
 * Request a vocabulary list for the topic/count/difficulty and
 * * store it in S.vocab. Guarded by S.busy and needSetup().
 */
async function makeVocab(){
  if(S.busy) return;
  if(needSetup()) return;
  const topic = $('#vocabTopic').value.trim() || 'everyday life';
  const count = Number($('#vocabCount').value) || 12;
  const offset = Number($('#vocabLevelOffset').value) || 0;
  const stepLabel = offset < 0 ? t('vocab.stepEasy') : offset > 0 ? t('vocab.stepHard') : t('vocab.stepAt');
  const btn = $('#vocabBtn');
  S.busy = 'words';
  setBusy(btn, true);
  try {
    const lines = [ctx()];
    lines.push('TOPIC: ' + topic + '.');
    lines.push('COUNT: ' + count + ' words or short phrases.');
    lines.push('DIFFICULTY: ' + stepLabel + ' ' + levelLabel() + '.');
    lines.push('Choose words a learner would actually meet and need in this topic, not dictionary exotica. Vary part of speech.');
    lines.push('Reply with JSON only:');
    lines.push('{"topic":"' + topic.replace(/"/g, '') + '","words":[{"word":"in ' + langName(S.learn) + '","reading":"pronunciation or transliteration if the script is not Latin, else empty","pos":"noun / verb / phrase","native":"meaning in ' + langName(S.native) + '","example":"one natural sentence in ' + langName(S.learn) + '","exampleNative":"its translation in ' + langName(S.native) + '","note":"nuance, collocation or formality in ' + langName(S.native) + ', max 22 words"}]}');
    S.vocab = await askJson([{ role:'system', content:'You are a ' + langName(S.learn) + ' lexicographer and teacher. You choose high-value vocabulary and explain nuance precisely.' }, { role:'user', content:lines.join('\n') }], { maxTokens:2000 });
    S.fc = { i:0, flip:false };
    renderVocab();
    save();
    $('#vocabOut').scrollIntoView({ behavior:'smooth', block:'start' });
  } catch(err) {
    toast(describeError(err));
  } finally {
    S.busy = '';
    setBusy(btn, false);
  }
}

// "Known" is tracked per target language — the same word learned in Spanish
// and in French are two different achievements.
/**
 * localStorage key for a "known" word — namespaced per target
 * * language so the same word in two languages counts twice.
 * * @param {string} word
 * * @returns {string}
 */
function knownKey(word){ return S.learn + ':' + String(word || '').toLowerCase(); }
/**
 * Whether a word is marked known for the current target language.
 * * @param {string} word
 * * @returns {boolean}
 */
function isKnown(word){ return !!S.known[knownKey(word)]; }

/**
 * Render vocabulary in list or flashcard mode per S.vocabMode.
 */
function renderVocab(){
  const d = S.vocab;
  const out = $('#vocabOut');
  const words = d && Array.isArray(d.words) ? d.words.filter(w => w && w.word) : [];
  if(!words.length){ out.hidden = true; return; }

  let html = '<div class="vhead">' +
    '<div class="seg" role="group" aria-label="' + esc(t('vocab.viewAria')) + '"><button type="button" data-vmode="list" aria-selected="' + (S.vocabMode !== 'cards') + '">' + esc(t('vocab.list')) + '</button>' +
    '<button type="button" data-vmode="cards" aria-selected="' + (S.vocabMode === 'cards') + '">' + esc(t('vocab.cards')) + '</button></div>' +
    '<button class="btn ghost tiny" id="vocabSpeakAll" type="button">' + esc(t('vocab.hearAll')) + '</button></div>';

  if(S.vocabMode === 'cards'){
    const i = Math.max(0, Math.min(words.length - 1, S.fc.i));
    const w = words[i];
    const knownCount = words.filter(x => isKnown(x.word)).length;
    html += '<div class="fc' + (S.fc.flip ? ' flip' : '') + '" id="fcCard"><div class="fcInner">' +
      '<div class="fcFace"><div class="fcWord"' + dirAttr() + '>' + esc(w.word) + '</div>' +
        (w.reading ? '<div class="fcRead">' + esc(w.reading) + '</div>' : '') +
        '<div class="fcHint">' + esc(t('vocab.tapFlip')) + '</div></div>' +
      '<div class="fcFace back"><div class="fcNat"' + dirAttr() + '>' + esc(w.native || '') + '</div>' +
        (w.example ? '<div class="fcEx"' + dirAttr() + '>' + esc(w.example) + '</div>' : '') +
        (w.exampleNative ? '<div class="fcEx" style="color:var(--muted);font-style:italic">' + esc(w.exampleNative) + '</div>' : '') +
        (w.note ? '<div class="fcHint">' + esc(w.note) + '</div>' : '') + '</div>' +
      '</div></div>';
    html += '<div class="fcNav">' +
      '<button class="btn ghost tiny" id="fcPrev" type="button">' + esc(t('vocab.back')) + '</button>' +
      '<span class="fcCount">' + t('vocab.fcCount', { i:i + 1, n:words.length, k:knownCount }) + '</span>' +
      '<button class="btn ghost tiny" id="fcNext" type="button">' + esc(t('vocab.next')) + '</button></div>';
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' +
      '<button class="btn ghost tiny" id="fcSpeak" type="button">' + esc(t('rp.listen')) + '</button>' +
      '<button class="btn ghost tiny" id="fcKnow" type="button">' + esc(isKnown(w.word) ? t('vocab.stillLearning') : t('vocab.iKnow')) + '</button>' +
      '</div>';
  } else {
    html += '<section class="card"><h2 style="font-size:18px;margin:0 0 2px">' + esc(d.topic || t('vocab.yourList')) + '</h2>' +
      '<p class="hintLine" style="margin:0 0 4px">' + t('vocab.meta', { n:words.length, learn:langName(S.learn), level:levelLabel() }) + '</p></section>';
    words.forEach((w, i) => {
      const known = isKnown(w.word);
      html += '<article class="vcard' + (known ? ' known' : '') + '">' +
        '<div class="vtop"><span class="vword"' + dirAttr() + '>' + esc(w.word) + '</span>' +
          (w.reading ? '<span class="vread">' + esc(w.reading) + '</span>' : '') +
          (w.pos ? '<span class="vpos">' + esc(w.pos) + '</span>' : '') +
          '<button class="btn ghost tiny" type="button" data-speak-v="' + i + '" style="margin-left:auto">' + esc(t('rp.listen')) + '</button></div>' +
        '<div class="vnative"' + dirAttr() + '>' + esc(w.native || '') + '</div>' +
        (w.example ? '<p class="vex"' + dirAttr() + '>' + esc(w.example) + '</p>' : '') +
        (w.exampleNative ? '<p class="vexn"' + dirAttr() + '>' + esc(w.exampleNative) + '</p>' : '') +
        (w.note ? '<p class="vnote">' + esc(w.note) + '</p>' : '') +
        '<label class="vknow"><input type="checkbox" data-know="' + i + '"' + (known ? ' checked' : '') + '> ' + esc(t('vocab.iKnowOne')) + '</label>' +
        '</article>';
    });
  }
  out.innerHTML = html;
  out.hidden = false;
}

/* ------------------------------------------------------------------
 * Grammar coach
 * ------------------------------------------------------------------ */
/**
 * Rebuild the grammar-focus picker buttons.
 */
function renderFocus(){
  $('#grFocus').innerHTML = FOCUS.map(f => (
    '<button type="button" class="scene' + (S.grFocus === f.id ? ' on' : '') + '" data-focus="' + f.id + '" style="min-height:auto;padding:9px 11px">' +
    '<b>' + esc(t('focus.' + f.id)) + '</b></button>'
  )).join('');
}

/**
 * Send the learner's sentence plus focus area to the AI coach
 * * and store the result in S.grammar. Guarded by S.busy and needSetup().
 */
async function checkGrammar(){
  if(S.busy) return;
  if(needSetup()) return;
  const text = $('#grText').value.trim();
  if(!text){ toast(t('toast.writeFirst')); $('#grText').focus(); return; }
  const focus = FOCUS.find(f => f.id === S.grFocus) || FOCUS[0];
  const btn = $('#grBtn');
  S.busy = 'grammar';
  setBusy(btn, true);
  try {
    const lines = [ctx()];
    lines.push('THE LEARNER WROTE (in ' + langName(S.learn) + '):');
    lines.push(text);
    lines.push('');
    lines.push('FOCUS: ' + focus.ask + '.');
    lines.push('Correct it. If it is already correct, say so and still offer a more natural phrasing.');
    lines.push('Explain every change in ' + langName(S.native) + ', briefly — the rule behind it, not just the fix.');
    lines.push('Reply with JSON only:');
    lines.push('{"corrected":"the corrected sentence in ' + langName(S.learn) + '","verdict":"one line in ' + langName(S.native) + '","issues":[{"original":"the wrong bit","fixed":"the fixed bit","why":"why, in ' + langName(S.native) + ', max 25 words","rule":"the grammar rule in ' + langName(S.native) + '"}],"alternatives":[{"text":"in ' + langName(S.learn) + '","register":"polite / casual / formal","when":"when to say it, in ' + langName(S.native) + '"}],"drill":[{"prompt":"a short practice sentence or question in ' + langName(S.learn) + '","answer":"the model answer"}]}');
    lines.push('Give 2–3 alternatives across registers and 2 drills. Quote the learner\'s exact words in "original".');
    S.grammar = await askJson([{ role:'system', content:'You are a precise, kind ' + langName(S.learn) + ' grammar coach for a ' + levelLabel() + ' learner whose native language is ' + langName(S.native) + '. You correct what is wrong, explain the rule, and never overwhelm.' }, { role:'user', content:lines.join('\n') }], { maxTokens:1800 });
    renderGrammar();
    save();
    $('#grOut').scrollIntoView({ behavior:'smooth', block:'start' });
  } catch(err) {
    toast(describeError(err));
  } finally {
    S.busy = '';
    setBusy(btn, false);
  }
}

/**
 * Render the grammar result: corrected sentence, verdict, issue
 * * diffs with rules, register alternatives, and reveal-answer drills.
 */
function renderGrammar(){
  const d = S.grammar;
  const out = $('#grOut');
  if(!d || (!d.corrected && !d.verdict)){ out.hidden = true; return; }
  const issues = Array.isArray(d.issues) ? d.issues.filter(i => i && (i.original || i.fixed)) : [];
  const alts = Array.isArray(d.alternatives) ? d.alternatives.filter(a => a && a.text) : [];
  const drills = Array.isArray(d.drill) ? d.drill.filter(x => x && (x.prompt || x.answer)) : [];

  let html = '<section class="card">';
  html += '<p class="storyMeta" style="margin-bottom:8px">' + esc(t('gr.corrected')) + '</p>';
  html += '<div class="corrected"' + dirAttr() + '>' + esc(d.corrected || '') + '</div>';
  if(d.verdict) html += '<p class="verdict">' + esc(d.verdict) + '</p>';
  html += '<div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn ghost tiny" id="grSpeak" type="button">' + esc(t('rp.listen')) + '</button>' +
    '<button class="btn ghost tiny" id="grCopy" type="button">' + esc(t('common.copy')) + '</button></div>';
  if(issues.length){
    html += '<div style="margin-top:14px">' + issues.map(i => (
      '<div class="issue"><div class="swap"><s>' + esc(i.original) + '</s><span>→</span><b>' + esc(i.fixed) + '</b></div>' +
      (i.why ? '<p>' + esc(i.why) + '</p>' : '') +
      (i.rule ? '<p style="color:var(--ink-2)">' + esc(t('gr.rule')) + ': ' + esc(i.rule) + '</p>' : '') + '</div>'
    )).join('') + '</div>';
  }
  html += '</section>';

  if(alts.length){
    html += '<section class="card"><h2 style="font-size:18px;margin:0 0 8px">' + esc(t('gr.howNative')) + '</h2>' +
      alts.map(a => '<div class="alt"><span class="reg">' + esc(a.register || 'neutral') + '</span><span' + dirAttr() + '>' + esc(a.text) + '</span>' +
        (a.when ? '<p>' + esc(a.when) + '</p>' : '') + '</div>').join('') + '</section>';
  }

  if(drills.length){
    html += '<section class="card"><h2 style="font-size:18px;margin:0 0 6px">' + esc(t('gr.tryIt')) + '</h2>' +
      drills.map((x, i) => '<div class="drill"><div' + dirAttr() + '>' + esc(x.prompt || '') + '</div>' +
        '<button class="btn ghost tiny" type="button" data-drill="' + i + '" style="margin-top:6px">' + esc(t('common.showAnswer')) + '</button>' +
        '<div class="drillAns" id="drill-' + i + '" hidden' + dirAttr() + '>' + esc(x.answer || '') + '</div></div>').join('') + '</section>';
  }

  out.innerHTML = html;
  out.hidden = false;
}

/* ------------------------------------------------------------------
 * UI helpers
 * ------------------------------------------------------------------ */
let toastTimer = 0;
/**
 * Show a transient toast message for ~4.2 s (shared timer).
 * * @param {string} msg
 */
function toast(msg){
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
}
/**
 * Disable a button and flag it busy while a request runs.
 * * @param {Element} btn
 * * @param {boolean} on
 */
function setBusy(btn, on){
  btn.disabled = !!on;
  btn.classList.toggle('busy', !!on);
}
// Auto-grow the composer between 48–130px so long lines stay visible.
/**
 * Auto-size a textarea between 48–130 px as content grows.
 * * @param {HTMLTextAreaElement} el
 */
function grow(el){
  el.style.height = 'auto';
  el.style.height = Math.min(130, Math.max(48, el.scrollHeight)) + 'px';
}
/**
 * Sync the header status UI with aiReady(): shows the model name
 * * when configured, hides pill+gear and reveals the Connect CTA otherwise.
 */
function statusPill(){
  const pill = $('#statusPill');
  const ready = aiReady();
  const connect = $('#connectBtn');
  const gear = $('#settingsBtn');
  // No endpoint → hide the status pill and settings gear, show a CTA instead
  // (same pattern as the other aikit apps).
  pill.hidden = !ready;
  if(connect) connect.hidden = ready;
  if(gear) gear.hidden = !ready;
  pill.classList.toggle('on', ready);
  $('#statusText').textContent = ready ? S.cfg.model : t('status.noAi');
  pill.title = ready ? t('status.using', { model:S.cfg.model }) : t('status.pillTitle');
}
/**
 * Gate for AI actions: returns false when configured; otherwise
 *  * toasts and opens the settings sheet, returning true.
 */
function needSetup(){
  if(aiReady()) return false;
  toast(t('toast.needSetup'));
  openSettings();
  return true;
}
/**
 * Push current language/level names into every labeled element
 *  * (learner bar, placeholders, tooltips) and reset the cached TTS voice.
 */
function refreshLanguageLabels(){
  const learn = langName(S.learn);
  const nat = langName(S.native);
  $$('.learnName').forEach(el => { el.textContent = learn; });
  $$('.nativeName').forEach(el => { el.textContent = nat; });
  $('#pillLearn').textContent = learn;
  $('#pillLevel').textContent = levelLabel();
  $('#pillNative').textContent = nat;
  $('#langPill').title = t('setup.langPillTitle', { learn:learn, level:levelLabel() });
  $('#rpInput').placeholder = t('rp.inputPhDyn', { lang:learn });
  $('#grText').placeholder = t('gr.inputPhDyn', { lang:learn });
  document.documentElement.lang = 'en';
  // Voice ranking is per target language — drop the cached pick.
  TTS.voice = null;
  TTS.lang = '';
}

/* ------------------------------------------------------------------
 * Setup sheet
 * ------------------------------------------------------------------ */
/**
 * Populate both setup-sheet language dropdowns from LANGS.
 */
function fillLanguageSelects(){
  const opts = LANGS.map(l => '<option value="' + l.id + '">' + esc(l.name) + ' — ' + esc(l.native) + '</option>').join('');
  $('#setLearn').innerHTML = opts;
  $('#setNative').innerHTML = opts;
}
/**
 * Fill and show the language/level setup sheet.
 */
function openSetup(){
  $('#setLearn').value = S.learn;
  $('#setNative').value = S.native;
  $$('#setLevel button').forEach(b => b.setAttribute('aria-selected', b.dataset.level === S.level ? 'true' : 'false'));
  $('#levelHint').textContent = levelHint();
  $('#setupSheet').hidden = false;
}
/**
 * Hide the setup sheet.
 */
function closeSetup(){ $('#setupSheet').hidden = true; }
/**
 * Commit setup-sheet choices: validates learn≠native, clears
 *  * generated content when the target language changed, persists and closes.
 */
function applySetup(){
  const learn = $('#setLearn').value;
  const native = $('#setNative').value;
  if(learn === native){
    toast(t('toast.sameLang'));
    return;
  }
  const changed = learn !== S.learn;
  S.learn = learn;
  S.native = native;
  const lvl = $$('#setLevel button').find(b => b.getAttribute('aria-selected') === 'true');
  S.level = lvl ? lvl.dataset.level : S.level;
  if(changed){
    // A different target language means the old material is noise.
    S.rp.turns = [];
    S.story = null;
    S.quiz = {};
    S.vocab = null;
    S.grammar = null;
    renderRp();
    renderStory();
    renderVocab();
    renderGrammar();
  }
  refreshLanguageLabels();
  TTS.voice = null;
  save();
  closeSetup();
  toast(t('toast.nowPractising', { lang:langName(S.learn), level:levelLabel() }));
}

/* ------------------------------------------------------------------
 * Settings
 * ------------------------------------------------------------------ */
/**
 * Fill the settings sheet from S.cfg and show it.
 */
function openSettings(){
  $('#cfgUrl').value = S.cfg.baseUrl || '';
  $('#cfgKey').value = S.cfg.apiKey || '';
  $('#cfgModel').value = S.cfg.model || '';
  $('#cfgTemp').value = S.cfg.temperature == null ? 0.7 : S.cfg.temperature;
  $('#cfgTempVal').textContent = Number($('#cfgTemp').value).toFixed(2);
  $('#cfgKey').type = 'password';
  $('#toggleKey').textContent = t('settings.show');
  $('#modelChips').hidden = true;
  $('#modelChips').innerHTML = '';
  setTest('');
  updateResolved();
  $('#settingsSheet').hidden = false;
  setTimeout(() => $('#cfgUrl').focus(), 60);
}
/**
 * Hide the settings sheet.
 */
function closeSettings(){ $('#settingsSheet').hidden = true; }
/**
 * Show the normalized endpoint URL under the base-URL field.
 */
function updateResolved(){
  const raw = $('#cfgUrl').value.trim();
  $('#cfgResolved').textContent = raw ? resolveEndpoint(raw) : '—';
}
/**
 * Collect the settings form into a cfg object; prepends https://
 *  * when the scheme is missing and strips trailing slashes.
 *  * @returns {object} cfg record
 */
function readSettings(){
  let url = $('#cfgUrl').value.trim();
  if(url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
  return {
    baseUrl: url.replace(/\/+$/, ''),
    apiKey: $('#cfgKey').value.trim(),
    model: $('#cfgModel').value.trim(),
    temperature: Number($('#cfgTemp').value)
  };
}
/**
 * Write a status line into the settings test-result area.
 *  * @param {string} msg
 *  * @param {string} [kind] - 'ok' | 'bad' styling class
 */
function setTest(msg, kind){
  const el = $('#testResult');
  el.textContent = msg;
  el.className = 'testResult' + (kind ? ' ' + kind : '');
}
/**
 * Send a one-word probe chat to verify endpoint+key+model.
 *  * Uses unsaved form values via readSettings().
 */
async function testConnection(){
  const cfg = readSettings();
  if(!cfg.baseUrl || !cfg.model){ setTest(t('set.errNeed'), 'bad'); return; }
  setTest(t('set.testing', { model:cfg.model }));
  try {
    const out = await chat([{ role:'user', content:'Reply with exactly one word: ready' }], { cfg, maxTokens:12 });
    setTest(t('set.connected', { reply:String(out).trim().slice(0, 40) }), 'ok');
  } catch(err) {
    setTest(describeError(err), 'bad');
  }
}
/**
 * GET {endpoint}/models and render model id chips for one-click
 *  * selection into the model field. Caps the list at 120.
 */
async function fetchModels(){
  const cfg = readSettings();
  if(!cfg.baseUrl){ setTest(t('set.errNeedUrl'), 'bad'); return; }
  const url = resolveEndpoint(cfg.baseUrl).replace(/\/chat\/completions$/i, '') + '/models';
  setTest(t('set.listing'));
  try {
    const res = await fetch(url, { headers: authHeaders(cfg) });
    if(!res.ok){ setTest(t('set.errList', { status:res.status }), 'bad'); return; }
    const data = await res.json();
    // Cap the chip list — some providers expose hundreds of models.
    const list = ((data && (data.data || data.models)) || []).map(m => (m && (m.id || m.name)) || '').filter(Boolean).slice(0, 120);
    if(!list.length){ setTest(t('set.noModels'), 'bad'); return; }
    const box = $('#modelChips');
    box.hidden = false;
    box.innerHTML = list.map(id => '<button type="button" data-model="' + esc(id) + '">' + esc(id) + '</button>').join('');
    setTest(t('set.found', { n:list.length }), 'ok');
  } catch(err) {
    setTest(describeError(err), 'bad');
  }
}

/* ------------------------------------------------------------------
 * Tabs
 * ------------------------------------------------------------------ */
/**
 * Switch the visible tab pane and persist S.tab.
 */
function setTab(tab){
  S.tab = ['roleplay','story','words','grammar'].indexOf(tab) >= 0 ? tab : 'roleplay';
  $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === S.tab ? 'true' : 'false'));
  $('#paneRoleplay').hidden = S.tab !== 'roleplay';
  $('#paneStory').hidden = S.tab !== 'story';
  $('#paneWords').hidden = S.tab !== 'words';
  $('#paneGrammar').hidden = S.tab !== 'grammar';
  save();
}

/* ------------------------------------------------------------------
 * Wiring
 * ------------------------------------------------------------------ */
function wire(){
  // language + level
  $('#editSetup').addEventListener('click', openSetup);
  $('#langPill').addEventListener('click', openSetup);
  $$('[data-close-setup]').forEach(el => el.addEventListener('click', closeSetup));
  $('#setCancel').addEventListener('click', closeSetup);
  $('#setSave').addEventListener('click', applySetup);
  $('#setLearn').addEventListener('change', () => {
    if($('#setLearn').value === $('#setNative').value){
      const alt = LANGS.find(l => l.id !== $('#setNative').value);
      if(alt) $('#setLearn').value = alt.id;
      toast(t('toast.langDiffer'));
    }
  });
  $$('#setLevel button').forEach(b => b.addEventListener('click', () => {
    $$('#setLevel button').forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
    $('#levelHint').textContent = levelHint();
  }));

  // tabs
  $$('#tabs button').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

  // theme
  $('#themeBtn').addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    $('#themeColor').setAttribute('content', dark ? '#121413' : '#f4f2ea');
    S.theme = dark ? 'dark' : 'light';
    save();
  });

  // settings
  const connectBtn = $('#connectBtn');
  if(connectBtn) connectBtn.addEventListener('click', openSettings);
  $('#settingsBtn').addEventListener('click', openSettings);
  $('#statusPill').addEventListener('click', openSettings);
  $$('[data-close-settings]').forEach(el => el.addEventListener('click', closeSettings));
  $('#settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    S.cfg = readSettings();
    save();
    statusPill();
    closeSettings();
    toast(t('toast.settingsSaved'));
  });
  $('#cfgUrl').addEventListener('input', updateResolved);
  $('#cfgTemp').addEventListener('input', () => { $('#cfgTempVal').textContent = Number($('#cfgTemp').value).toFixed(2); });
  $('#toggleKey').addEventListener('click', () => {
    const k = $('#cfgKey');
    const show = k.type === 'password';
    k.type = show ? 'text' : 'password';
    $('#toggleKey').textContent = show ? t('settings.hide') : t('settings.show');
  });
  $('#testConn').addEventListener('click', testConnection);
  $('#fetchModels').addEventListener('click', fetchModels);
  $('#modelChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-model]');
    if(!b) return;
    $('#cfgModel').value = b.dataset.model;
    toast(t('toast.modelSet', { model:b.dataset.model }));
  });

  // roleplay
  $('#scenes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-scene]');
    if(!b) return;
    S.rp.scene = b.dataset.scene;
    renderScenes();
    syncRolePlaceholders();
    save();
  });
  $('#rpDetail').addEventListener('input', () => { S.rp.detail = $('#rpDetail').value; save(); });
  $('#rpTheirRole').addEventListener('input', () => { S.rp.their = $('#rpTheirRole').value; save(); });
  $('#rpYourRole').addEventListener('input', () => { S.rp.your = $('#rpYourRole').value; save(); });
  $('#rpStart').addEventListener('click', rpStart);
  $('#rpRestart').addEventListener('click', () => {
    S.rp.turns = [];
    renderRp();
    save();
    $('#rpDetail').focus();
  });
  $('#rpForm').addEventListener('submit', (e) => { e.preventDefault(); rpSend(); });
  $('#rpInput').addEventListener('input', () => grow($('#rpInput')));
  $('#rpInput').addEventListener('keydown', (e) => {
    if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); rpSend(); }
  });
  $('#rpMic').addEventListener('click', () => startRec('roleplay'));
  $('#rpHintBtn').addEventListener('click', () => {
    const hint = $('#rpHint');
    const lastAi = [...S.rp.turns].reverse().find(t => t.role === 'assistant' && t.hint);
    if(!lastAi){ toast(t('toast.noHint')); return; }
    hint.textContent = lastAi.hint;
    hint.hidden = false;
    hint.scrollIntoView({ behavior:'smooth', block:'center' });
  });
  $('#rpSlowBtn').addEventListener('click', () => {
    const last = [...S.rp.turns].reverse().find(t => t.role === 'assistant');
    if(!last){ toast(t('toast.nothingRepeat')); return; }
    speak(last.text, { rate:0.45, pitch:0.8 });
  });
  $('#rpChat').addEventListener('click', (e) => {
    const speakBtn = e.target.closest('[data-speak]');
    if(speakBtn){
      const t = S.rp.turns[Number(speakBtn.dataset.speak)];
      if(t) speak(t.text);
      return;
    }
    const slowBtn = e.target.closest('[data-slow]');
    if(slowBtn){
      const t = S.rp.turns[Number(slowBtn.dataset.slow)];
      if(t) speak(t.text, { rate:0.4, pitch:0.8 });
      return;
    }
    const reveal = e.target.closest('[data-reveal]');
    if(reveal){
      const p = $('#tr-' + reveal.dataset.reveal);
      if(p){ p.hidden = !p.hidden; reveal.textContent = p.hidden ? t('rp.translate') : t('common.hide'); }
    }
  });

  // stories
  $('#storyBtn').addEventListener('click', makeStory);
  $('#storyOut').addEventListener('click', (e) => {
    if(e.target.closest('#storySpeak')){
      if(S.story) speak(S.story.text);
      return;
    }
    if(e.target.closest('#storyTranslate')){
      const p = $('#storyTranslation');
      const b = e.target.closest('#storyTranslate');
      if(p){ p.hidden = !p.hidden; b.textContent = p.hidden ? t('story.showTr') : t('story.hideTr'); }
      return;
    }
    const opt = e.target.closest('[data-opt]');
    if(opt && S.story){
      const qi = Number(opt.dataset.q);
      if(S.quiz[qi] != null) return;
      S.quiz[qi] = Number(opt.dataset.opt);
      renderStory();
      save();
    }
  });

  // vocabulary
  $('#vocabBtn').addEventListener('click', makeVocab);
  $('#vocabOut').addEventListener('click', (e) => {
    const mode = e.target.closest('[data-vmode]');
    if(mode){
      S.vocabMode = mode.dataset.vmode;
      renderVocab();
      save();
      return;
    }
    if(e.target.closest('#fcPrev')){
      S.fc.i = Math.max(0, S.fc.i - 1);
      S.fc.flip = false;
      renderVocab();
      return;
    }
    if(e.target.closest('#fcNext')){
      const max = (S.vocab && S.vocab.words ? S.vocab.words.length : 1) - 1;
      S.fc.i = Math.min(max, S.fc.i + 1);
      S.fc.flip = false;
      renderVocab();
      return;
    }
    if(e.target.closest('#fcCard')){
      S.fc.flip = !S.fc.flip;
      const card = $('#fcCard');
      if(card) card.classList.toggle('flip', S.fc.flip);
      return;
    }
    if(e.target.closest('#fcSpeak')){
      const w = S.vocab && S.vocab.words ? S.vocab.words[S.fc.i] : null;
      if(w) speak(w.word + (w.example ? '. ' + w.example : ''));
      return;
    }
    if(e.target.closest('#fcKnow')){
      const w = S.vocab && S.vocab.words ? S.vocab.words[S.fc.i] : null;
      if(!w) return;
      const key = knownKey(w.word);
      if(S.known[key]) delete S.known[key]; else S.known[key] = 1;
      save();
      renderVocab();
      return;
    }
    if(e.target.closest('#vocabSpeakAll')){
      const words = S.vocab && Array.isArray(S.vocab.words) ? S.vocab.words : [];
      if(words.length) speak(words.map(w => w.word).join('. '));
      return;
    }
    const sp = e.target.closest('[data-speak-v]');
    if(sp){
      const w = S.vocab.words[Number(sp.dataset.speakV)];
      if(w) speak(w.word + (w.example ? '. ' + w.example : ''));
    }
  });
  $('#vocabOut').addEventListener('change', (e) => {
    const box = e.target.closest('[data-know]');
    if(!box || !S.vocab || !Array.isArray(S.vocab.words)) return;
    const w = S.vocab.words[Number(box.dataset.know)];
    if(!w) return;
    const key = knownKey(w.word);
    if(box.checked) S.known[key] = 1; else delete S.known[key];
    save();
    renderVocab();
  });

  // grammar
  renderFocus();
  $('#grFocus').addEventListener('click', (e) => {
    const b = e.target.closest('[data-focus]');
    if(!b) return;
    S.grFocus = b.dataset.focus;
    renderFocus();
    save();
  });
  $('#grBtn').addEventListener('click', checkGrammar);
  $('#grMic').addEventListener('click', () => startRec('grammar'));
  $('#grText').addEventListener('input', () => { S.grText = $('#grText').value; save(); });
  $('#grExample').addEventListener('click', () => {
    // Each sample deliberately contains learner-level mistakes so the coach
    // has something real to correct on first click.
    const samples = {
      es:'Ayer yo va al mercado y compro tres manzanas, pero no sé si el precio es bueno.',
      fr:'Hier je vais au marché et j\'achète des pommes, mais je ne sais pas si le prix est bon.',
      de:'Gestern ich gehe zum Markt und kaufe drei Äpfel, aber ich weiß nicht ob der Preis gut ist.',
      it:'Ieri io vado al mercato e compro tre mele, ma non so se il prezzo è buono.',
      pt:'Ontem eu vou ao mercado e compro três maçãs, mas não sei se o preço é bom.',
      ja:'昨日私は市場に行く、そしてリンゴを三つ買った。でも値段がいいかどうかわからない。',
      ko:'어제 나는 시장에 가고 사과 세 개를 샀어요. 하지만 가격이 좋은지 모르겠어요.',
      zh:'昨天我去市场买三个苹果，但是我不知道价格好不好。',
      ar:'أمس أنا أذهب إلى السوق وأشتري ثلاث تفاحات، لكن لا أعرف إذا السعر جيد.',
      ru:'Вчера я иду на рынок и покупаю три яблока, но я не знаю хорошая ли цена.',
      hi:'कल मैं बाज़ार जाता हूँ और तीन सेब खरीदता हूँ, लेकिन मुझे नहीं पता कीमत अच्छी है या नहीं।',
      id:'Kemarin saya pergi ke pasar dan beli tiga apel, tapi saya tidak tahu apakah harganya bagus.',
      vi:'Hôm qua tôi đi chợ và mua ba quả táo, nhưng tôi không biết giá có tốt không.',
      tr:'Dün ben pazara gidiyorum ve üç elma alıyorum, ama fiyat iyi mi bilmiyorum.',
      th:'เมื่อวานฉันไปตลาดและซื้อแอปเปิ้ลสามลูก แต่ไม่รู้ว่าราคาดีหรือเปล่า',
      nl:'Gisteren ik ga naar de markt en koop drie appels, maar ik weet niet of de prijs goed is.',
      pl:'Wczoraj ja idę na rynek i kupuję trzy jabłka, ale nie wiem czy cena jest dobra.',
      en:'Yesterday I goes to the market and buy three apples, but I don\'t know if the price is good.'
    };
    $('#grText').value = samples[S.learn] || samples.en;
    S.grText = $('#grText').value;
    save();
  });
  $('#grOut').addEventListener('click', async (e) => {
    if(e.target.closest('#grSpeak')){
      if(S.grammar) speak(S.grammar.corrected || '');
      return;
    }
    if(e.target.closest('#grCopy')){
      try { await navigator.clipboard.writeText((S.grammar && S.grammar.corrected) || ''); toast(t('toast.copied')); }
      catch(err) { toast(t('toast.copyFail')); }
      return;
    }
    const d = e.target.closest('[data-drill]');
    if(d){
      const ans = $('#drill-' + d.dataset.drill);
      if(ans){ ans.hidden = !ans.hidden; d.textContent = ans.hidden ? t('common.showAnswer') : t('common.hideAnswer'); }
    }
  });

  // word popovers (works in any rendered text)
  document.addEventListener('mouseover', (e) => {
    const w = e.target.closest('.w');
    if(w) showPop(w);
  });
  document.addEventListener('mouseout', (e) => {
    if(e.target.closest('.w')) hidePop();
  });
  document.addEventListener('focusin', (e) => {
    const w = e.target.closest('.w');
    if(w) showPop(w);
  });
  document.addEventListener('focusout', (e) => {
    if(e.target.closest('.w')) hidePop();
  });
  document.addEventListener('click', (e) => {
    const w = e.target.closest('.w');
    if(w){ e.preventDefault(); showPop(w); return; }
    if(!e.target.closest('#wordPop')) hidePop();
  });
  window.addEventListener('scroll', () => hidePop(), { passive:true });
  window.addEventListener('resize', () => hidePop());
  window.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){ hidePop(); closeSetup(); closeSettings(); stopSpeech(); }
  });
  window.addEventListener('beforeunload', stopSpeech);
  if(window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { TTS.voice = null; };

  /* ---------- UI language selector ---------- */
  const langSelect = $('#langSelect');
  if (langSelect) {
    const langBtn = langSelect.querySelector('.lang-btn');
    const langMenu = langSelect.querySelector('.lang-menu');
    const langItems = [...langMenu.querySelectorAll('li')];
    const langFull = langBtn.querySelector('.lang-full');
    const langCode = langBtn.querySelector('.lang-code');
    const curFile = location.pathname.split('/').pop() || 'index.html';
        /**
     * Mark the current page's language in the menu and sync the button label.
     */
const markLang = () => {
      langItems.forEach(li => {
        const on = li.dataset.value === curFile;
        li.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) { langFull.textContent = li.dataset.full; langCode.textContent = li.dataset.code; }
      });
    };
        /**
     * Close the language dropdown.
     */
const closeLang = () => { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); };
    markLang();
    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = langMenu.hidden;
      langMenu.hidden = !open;
      langBtn.setAttribute('aria-expanded', String(open));
    });
    langItems.forEach(li => li.addEventListener('click', () => { location.href = li.dataset.value; }));
    document.addEventListener('click', e => { if (!langSelect.contains(e.target)) closeLang(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLang(); });
  }

  /* ---------- Share ---------- */
    /**
   * Share the page URL via navigator.share, falling back to
   *  * clipboard copy + toast when the API is unavailable or cancelled.
   */
async function sharePage(){
    const data = { title: document.title, url: location.href };
    try {
      if (navigator.share) { await navigator.share(data); }
      else {
        await navigator.clipboard.writeText(location.href);
        toast(t('nav.copied'));
      }
    } catch (e) {}
  }
  const footShare = $('#footShare');
  if (footShare) footShare.addEventListener('click', sharePage);
  const shareBtn = $('#shareBtn');
  if (shareBtn) shareBtn.addEventListener('click', sharePage);

  /* ---------- Contact dialog ---------- */
  const contactSheet = $('#contactSheet');
  const contactForm = $('#contactForm');
  const contactStatus = $('#contactStatus');
  const cfSend = $('#cfSend');

    /**
   * Hide the contact sheet.
   */
function closeContact(){ if (contactSheet) contactSheet.hidden = true; }
  $$('[data-contact-open]').forEach(btn => btn.addEventListener('click', () => {
    if (!contactSheet) return;
    contactStatus.hidden = true; contactStatus.textContent = '';
    contactStatus.className = 'cStatus';
    contactSheet.hidden = false;
    const n = $('#cfName'); if (n) n.focus();
  }));
  $$('[data-close-contact]').forEach(el => el.addEventListener('click', closeContact));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && contactSheet && !contactSheet.hidden) closeContact(); });

  if (contactForm) contactForm.addEventListener('submit', async ev => {
    ev.preventDefault();
    if (cfSend.disabled) return;
        /**
     * Render a status line inside the contact sheet.
     *      * @param {string} msg
     *      * @param {boolean} ok - success styling
     */
const status = (msg, ok) => {
      contactStatus.hidden = false;
      contactStatus.textContent = msg;
      contactStatus.className = 'cStatus ' + (ok ? 'ok' : 'err');
    };
    const name = $('#cfName').value.trim();
    const email = $('#cfEmail').value.trim();
    const message = $('#cfMessage').value.trim();
    if (!name) { status(t('contact.errName'), false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status(t('contact.errEmail'), false); return; }
    if (message.length < 10) { status(t('contact.errMessage'), false); return; }
    cfSend.disabled = true;
    const sendLabel = cfSend.querySelector('span');
    const oldLabel = sendLabel ? sendLabel.textContent : '';
    if (sendLabel) sendLabel.textContent = t('contact.sending');
    try {
      const body = new URLSearchParams({
        name, email, message,
        // Honeypot: bots fill hidden fields, humans never see this input.
        website: contactForm.querySelector('[name="website"]').value || ''
      });
      const res = await fetch('https://jctansg.alwaysdata.net/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        contactForm.reset();
        status(t('contact.success'), true);
        setTimeout(closeContact, 2200);
      } else {
        status(t('contact.error'), false);
      }
    } catch (e) {
      status(t('contact.error'), false);
    } finally {
      cfSend.disabled = false;
      if (sendLabel) sendLabel.textContent = oldLabel;
    }
  });
}

/* ------------------------------------------------------------------
 * Boot
 * ------------------------------------------------------------------ */
// Prefer the browser's full language list over just navigator.language —
// the first entry is the UI locale, later ones are fallbacks the user reads.
/**
 * Guess the learner's native language from navigator.languages,
 *  * matching the first supported base subtag; falls back to 'en'.
 *  * @returns {string} language id
 */
function guessNative(){
  const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
  for(const tag of list){
    const base = String(tag || '').toLowerCase().split('-')[0];
    const hit = LANGS.find(l => l.id === base);
    if(hit) return hit.id;
  }
  return 'en';
}

/**
 * Rebuild the entire UI from persisted state S.
 */
function restore(){
  fillLanguageSelects();
  renderScenes();
  renderFocus();
  refreshLanguageLabels();
  statusPill();
  setTab(S.tab);
  $('#rpDetail').value = S.rp.detail;
  $('#rpTheirRole').value = S.rp.their;
  $('#rpYourRole').value = S.rp.your;
  syncRolePlaceholders();
  renderRp();
  renderStory();
  renderVocab();
  renderGrammar();
  $('#grText').value = S.grText;
  asrPaint();
}

/**
 * True when no saved state exists — drives first-run defaults
 *  * (native = browser language, learn = a different default) and auto-open
 *  * of the setup sheet.
 */
const firstRun = (() => {
  try { return !localStorage.getItem(LS_KEY); } catch(err) { return false; }
})();

load();
if(firstRun){
  // First run: assume the browser's language is the native one, then let them change it.
  S.native = guessNative();
  S.learn = S.native === 'es' ? 'fr' : 'es';
}
restore();
wire();
applyStaticI18n();
if(firstRun) openSetup();
