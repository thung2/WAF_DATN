const sqliPatterns = [

  // =========================
  // 1. BOOLEAN-BASED
  // =========================
  /or\s+1\s*=\s*1/i,
  /and\s+1\s*=\s*1/i,
  /or\s+'1'\s*=\s*'1'/i,
  /'\s*or\s*'1'='1/i,

  // =========================
  // 2. UNION-BASED
  // =========================
  /union\s+select/i,
  /union\s+all\s+select/i,

  // =========================
  // 3. COMMENT / BYPASS
  // =========================
  /--/,
  /#/,
  /\/\*/,     // /* comment */
  /\*\//,

  // =========================
  // 4. TIME-BASED
  // =========================
  /sleep\s*\(\s*\d+\s*\)/i,
  /benchmark\s*\(/i,
  /waitfor\s+delay/i,

  // =========================
  // 5. ERROR-BASED
  // =========================
  /convert\s*\(/i,
  /cast\s*\(/i,
  /@@version/i,
  /information_schema/i,

  // =========================
  // 6. STACKED QUERIES
  // =========================
  /;\s*select/i,
  /;\s*drop/i,
  /;\s*insert/i,
  /;\s*delete/i,
  /;\s*update/i,

  // =========================
  // 7. DANGEROUS KEYWORDS
  // =========================
  /\b(select|insert|delete|update|drop|truncate)\b/i,
  /\b(exec|execute)\b/i,
  /\bxp_cmdshell\b/i,

  // =========================
  // 8. LOGIN BYPASS
  // =========================
  /admin\s*'?\s*--/i,
  /'\s*or\s*1=1\s*--/i,

  // =========================
  // 9. ENCODED / BYPASS
  // =========================
  /%27/,        // '
  /%23/,        // #
  /%2D%2D/,     // --
  /%3D/,        // =
  /%22/,        // "

  // =========================
  // 10. ADVANCED
  // =========================
  /concat\s*\(/i,
  /load_file\s*\(/i,
  /into\s+outfile/i,
  /group_concat/i

];

module.exports = sqliPatterns;
