const xssPatterns = [

  // =========================
  // 1. SCRIPT TAG
  // =========================
  /<script.*?>.*?<\/script>/i,
  /<script/i,

  // =========================
  // 2. EVENT HANDLER
  // =========================
  /onerror\s*=/i,
  /onload\s*=/i,
  /onclick\s*=/i,
  /onmouseover\s*=/i,

  // =========================
  // 3. JAVASCRIPT PROTOCOL
  // =========================
  /javascript:/i,

  // =========================
  // 4. HTML TAG DANGEROUS
  // =========================
  /<img.*?>/i,
  /<iframe.*?>/i,
  /<svg.*?>/i,
  /<body.*?>/i,

  // =========================
  // 5. ENCODED XSS
  // =========================
  /%3Cscript/i,
  /%3C/i,   // <
  /%3E/i,   // >
  /%22/i,   // "
  /%27/i,   // '

  // =========================
  // 6. DOM-BASED
  // =========================
  /document\.cookie/i,
  /document\.location/i,
  /window\.location/i,

  // =========================
  // 7. ALERT / TEST PAYLOAD
  // =========================
  /alert\s*\(/i,
  /prompt\s*\(/i,
  /confirm\s*\(/i,

  // =========================
  // 8. ADVANCED
  // =========================
  /<.*?on\w+\s*=/i,   // bất kỳ event handler
  /<.*?javascript:/i

];

module.exports = xssPatterns;
