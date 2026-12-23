




module.exports = [


// =====================================================
// AUTHENTICATION BYPASS
// =====================================================

/\bor\b.+?=/i,
/\band\b.+?=/i,
/or\s+1=1/i,
/and\s+1=1/i,
/or\s+'1'='1/i,
/and\s+'1'='1/i,
/or\s+'a'='a/i,
/or\s+"1"="1/i,
/or\s+true/i,
/and\s+true/i,

// =====================================================
// UNION INJECTION
// =====================================================

/union\s+select/i,
/union\s+all\s+select/i,
/union\s+distinct/i,
/union.*from/i,
/union.*information_schema/i,
/union.*database/i,
/union.*version/i,
/union.*user/i,
/union.*group_concat/i,
/union.*concat/i,

// =====================================================
// SELECT / QUERY DISCOVERY
// =====================================================

/select\s+.*from/i,
/select\s+\*/i,
/select\s+version/i,
/select\s+user/i,
/select\s+database/i,
/select\s+count/i,
/select\s+sleep/i,
/select\s+benchmark/i,

// =====================================================
// DATABASE ENUMERATION
// =====================================================

/information_schema/i,
/mysql\.user/i,
/sysobjects/i,
/syscolumns/i,
/pg_tables/i,
/pg_user/i,
/sqlite_master/i,
/database\s*\(/i,
/version\s*\(/i,
/user\s*\(/i,

// =====================================================
// DATA MANIPULATION
// =====================================================

/insert\s+into/i,
/update\s+.*set/i,
/delete\s+from/i,
/drop\s+table/i,
/truncate\s+table/i,
/alter\s+table/i,
/create\s+table/i,
/rename\s+table/i,

// =====================================================
// TIME BASED SQLI
// =====================================================

/sleep\s*\(/i,
/benchmark\s*\(/i,
/waitfor\s+delay/i,
/pg_sleep\s*\(/i,
/dbms_lock\.sleep/i,
/delay\s+'0:0:/i,

// =====================================================
// ERROR BASED SQLI
// =====================================================

/extractvalue\s*\(/i,
/updatexml\s*\(/i,
/floor\s*\(rand/i,
/xpath/i,
/xmltype/i,

// =====================================================
// STORED PROCEDURE
// =====================================================

/exec\s*\(/i,
/execute\s*\(/i,
/xp_cmdshell/i,
/sp_executesql/i,
/xp_regread/i,
/xp_regwrite/i,

// =====================================================
// FILE ACCESS
// =====================================================

/load_file\s*\(/i,
/into\s+outfile/i,
/outfile/i,
/dumpfile/i,
/into\s+dumpfile/i,

// =====================================================
// COMMAND EXECUTION
// =====================================================

/cmd\.exe/i,
/powershell/i,
/\/bin\/bash/i,
/\/bin\/sh/i,
/whoami/i,

// =====================================================
// COMMENT ABUSE
// =====================================================

/--/i,
/#/i,
/\/\*/i,
/\*\//i,
/--\+/i,

// =====================================================
// ENCODED SQLI
// =====================================================

/%27/i,
/%22/i,
/%23/i,
/%2d%2d/i,
/%3b/i,

// =====================================================
// ADVANCED PAYLOADS
// =====================================================

/group_concat/i,
/concat\s*\(/i,
/having\s+/i,
/order\s+by/i,
/cast\s*\(/i,
/convert\s*\(/i,
/char\s*\(/i,
/ascii\s*\(/i,
/hex\s*\(/i,
/unhex\s*\(/i

];
