









const bayes = require('bayes');

console.log('🔥 BAYES AI LOADED WITH 300 REALISTIC PAYLOADS');

const classifier = bayes();

// ======================================
// SQLI DATASET (100)
// Thay thế mã băm MD5/SHA1 và hàm ít phổ biến bằng từ khóa cốt lõi
// ======================================

const SQLI_PAYLOADS = [
    // 1. Core SQL Keywords & Identifying (20)
    "current_user", "user()", "database()", "version()", "information_schema", 
    "select", "union", "sleep(", "table_name", "column_name",
    "@@version", "@@hostname", "current_database()", "sqlite_version()", "pg_sleep(",
    "order by", "group by", "having", "limit", "offset",

    // 2. Authentication Bypass (20)
    "' OR 1=1 --", "' OR '1'='1", "admin' --", "admin' #", "') OR ('1'='1",
    "' OR 1=1 LIMIT 1 --", "admin' or '1'='1", "' or 1=1--", "' OR TRUE--", "' OR FALSE--",
    "1' OR 'a'='a", "1' OR 'x'='x", "' OR ''='", "admin'/*", "' OR 2>1--",
    "admin' OR '1'='1'--", "') OR '1'='1'--", "admin'--", "1' OR 1=1--", "' OR 'a'='a",

    // 3. UNION & Error Based (20)
    "' UNION SELECT 1,2,3--", "UNION ALL SELECT NULL,NULL", "UNION SELECT @@version",
    "UNION SELECT user(),database()", "UNION SELECT table_name FROM information_schema.tables",
    "AND 1=(SELECT COUNT(*) FROM users)", "CAST((SELECT version()) as numeric)",
    "extractvalue(1,concat(0x7e,user()))", "updatexml(1,concat(0x7e,user()),1)",
    "UNION SELECT 1,2,3,4,5", "UNION SELECT username,password FROM users",
    "OR 1=1 UNION SELECT 1,2", "AND 1=0 UNION SELECT 1,2", "UNION SELECT schema_name",
    "UNION SELECT 1,load_file('/etc/passwd')", "UNION SELECT 1,current_user",
    "UNION SELECT 1,host_name", "UNION SELECT group_concat(user)", "UNION SELECT banner",
    "UNION SELECT @@global.version",

    // 4. Blind & Time Based (20)
    "AND 1=1", "AND 1=2", "OR 1=1", "AND ASCII(SUBSTRING(user(),1,1))>64",
    "AND LENGTH(database())>1", "AND MID(VERSION(),1,1)='5'", "SLEEP(5)",
    "WAITFOR DELAY '00:00:05'", "BENCHMARK(1000000,MD5(1))", "pg_sleep(5)",
    "AND SLEEP(10)", "OR SLEEP(5)", "WAITFOR DELAY '0:0:30'", "BENCHMARK(2000000,MD5(NOW()))",
    "IF(1=1,SLEEP(5),0)", "AND (SELECT 1 FROM (SELECT(SLEEP(5)))a)", "dbms_pipe.receive_message",
    "CASE WHEN 1=1 THEN SLEEP(5)", "AND 100=100", "AND 5>4",

    // 5. WAF Bypass & Advanced (20)
    "1/**/AND/**/1=1", "1%09and%091=1", "/*!50000UNION*/", "/*!50000SELECT*/",
    "SUBSTR('SQL' FROM 1 FOR 1)", "VERSION()LIKE(5)", "EXEC xp_cmdshell",
    "UTL_INADDR.get_host_address", "0x2720756e696f6e", "SUBSTRING(VERSION(),1,1)IN(4,3)",
    "1%0Aand%0A1=1", "1%0Dand%0D1=1", "(1)and(1)=(1)", "SUBSTR('SQL',1,1)",
    "VERSION() NOT IN(4,3)", "BETWEEN 3 AND 4", "aNd 1=1", "UnIoN SeLeCt",
    "information_schema.columns", "sys.databases"
];

// ======================================
// XSS DATASET (100)
// Rút ngắn các payload dài thành từ khóa đặc trưng
// ======================================

const XSS_PAYLOADS = [
    // 1. Core Keywords & Tags (25)
    "<script", "onerror=", "javascript:", "svg", "onload=", "alert(", "document.cookie",
    "confirm(", "prompt(", "src=", "eval(", "href=", "ontoggle=", "onfocus=", "onmouseover=",
    "onpointerover", "onstart=", "onscroll=", "onkeydown=", "onkeypress=", "onclick=",
    "innerHTML", "localStorage", "sessionStorage", "window.location",

    // 2. HTML5 & Event Handlers (25)
    "<img src=x onerror=alert(1)>", "<svg onload=alert(1)>", "<body onload=alert(1)>",
    "<details open ontoggle=alert(1)>", "<video><source onerror=javascript:alert(1)>",
    "<marquee onstart=alert(1)>", "<input autofocus onfocus=alert(1)>",
    "<audio src onloadstart=alert(1)>", "<meter value=2 onmouseover=alert(1)>",
    "<body ontouchstart=alert(1)>", "<iframe onload=alert(1)>", "<details/open/ontoggle=\"alert`1`\">",
    "<svg/onload=alert(1)>", "<div onpointerover=\"alert(1)\">", "<select autofocus onfocus=alert(1)>",
    "<textarea autofocus onfocus=alert(1)>", "<keygen autofocus onfocus=alert(1)>",
    "<video poster onerror=alert(1)>", "<video src=_ onloadstart=\"alert(1)\">",
    "<input type=\"hidden\" accesskey=\"X\" onclick=\"alert(1)\">",
    "<input oncontentvisibilityautostatechange=\"alert(1)\">",
    "<img src=1 oneonerrorrror=alert(1)>", "onpointerdown=", "onpointerenter=", "onpointerleave=",

    // 3. Encoded & Bypass (25)
    "&#106&#97&#118&#97&#115&#99&#114&#105&#112&#116&#58", "java%0ascript:alert(1)",
    "data:text/html;base64", "String.fromCharCode(", "\\u0061lert(1)", "\\x61lert(1)",
    "<noscript><p title=\"</noscript><img src=x onerror=alert(1)>\">",
    "javascript: //%0Aalert(1)", "javascript: //anything%0D%0A%0D%0Awindow.alert(1)",
    "&#X61;&#X6C;&#X65;&#X72;&#X74;(1)", "data:text/html,<script>alert(0)</script>",
    "vbscript:msgbox(\"XSS\")", "javascript:prompt(1)", "\\j\\a\\v\\a\\s\\c\\r\\i\\p\\t\\:",
    "eval(atob(", "history.replaceState(", "postMessage(", "setTimeout(", "setInterval(",
    "new Function(", "top['alert']", "self['alert']", "parent['alert']", "frames['alert']",
    "window['alert']",

    // 4. SVG/XML Context (25)
    "<svg><script>alert(1)</script></svg>", "<svg><desc><script>alert(1)</script></desc></svg>",
    "<svg><foreignObject><script>alert(1)</script></foreignObject></svg>",
    "<svg><title><script>alert(1)</script></title></svg>",
    "<svg><animatetransform onbegin='alert(1)'></animatetransform></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' onload='alert(1)'/>",
    "<svg><desc><![CDATA[</desc><script>alert(1)</script>]]></svg>",
    "<svg/onload=alert(/XSS/)>", "<svg><image href=\"x\" onerror=\"alert(1)\"/>",
    "<svg><use href=\"#x\" onbegin=\"alert(1)\"/>", "<svg onload=\"javascript:alert(1)\">",
    "<svg><rect width=\"100\" height=\"100\" onmouseover=\"alert(1)\">",
    "<svg><set attributeName=\"onmouseover\" to=\"alert(1)\"/>",
    "<svg><animate attributeName=\"onunload\" to=\"alert(1)\"/>",
    "<name><![CDATA[<script>confirm(1)</script>]]></name>",
    "<something:script xmlns:something='http://www.w3.org/1999/xhtml'>",
    "<?xml version=\"1.0\"?><svg onload=\"alert(1)\">", "<svg><script href=data:,alert(1) />",
    "url(\"data:image/jpg;base64,<\\/style><svg/onload=alert(1)>\")",
    "[a](javascript:prompt(1))", "[a](data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==)",
    "-(confirm)(document.domain)//", "%;alert(1);//", "#\"><img src=/ onerror=alert(2)>",
    "alert`1`"
];

// ======================================
// NORMAL DATASET (100)
// Thay thế bằng các từ khóa kỹ thuật nhưng hợp lệ để giảm False Positive
// ======================================

const NORMAL_PAYLOADS = [
    // 1. System & Info (25)
    "current weather", "user profile", "latest version", "database backup", "system information",
    "software updates", "server status", "version control", "user authentication", "database schema",
    "system settings", "latest release", "user dashboard", "database connection", "version history",
    "system logs", "user management", "database migration", "version number", "system performance",
    "user feedback", "database optimization", "versioning system", "system architecture", "user preferences",

    // 2. Navigation & Resources (25)
    "Sign in to your account", "Appearance settings", "Pricing and plans", "Documentation", "GitHub Blog",
    "Marketplace apps", "Enterprise solutions", "Small and medium teams", "Startups program", "Nonprofits",
    "Healthcare industry", "Financial services", "Manufacturing sector", "Government services", "Changelog",
    "Software Development", "DevOps workflow", "Security Lab", "Trending repositories", "Collections",
    "GitHub Sponsors", "Partner program", "Archive Program", "GitHub Stars", "Accelerator",

    // 3. Support & Legal (25)
    "Customer support", "Community forum", "Trust center", "Terms of service", "Privacy policy",
    "Status page", "Contact us", "Manage cookies", "Do not share my information", "Security and quality",
    "Insights and analytics", "Pull requests", "Action workflows", "Codespaces", "Issue tracking",
    "Code review", "Advanced Security", "Secret protection", "Copilot features", "Business insights",
    "Webinars and events", "Ebooks and reports", "GitHub Skills", "Maintainer Community", "API documentation",

    // 4. API & Technical (25)
    "search code repositories", "filter results quickly", "saved searches", "provide feedback",
    "sign up for free", "content-type: application/json", "accept: text/html", "user-agent: mozilla",
    "authorization: bearer", "cache-control: no-cache", "page=1&limit=10", "order_id=uuid-123",
    "host: github.com", "origin: https://github.com", "referer: https://github.com",
    "access-control-allow-origin", "x-frame-options: deny", "connection: keep-alive",
    "accept-language: en-US", "upgrade-insecure-requests", "pragma: no-cache", "set-cookie: session",
    "etag: 'v1'", "if-none-match", "content-length: 0"
];

// Huấn luyện mô hình Bayes
SQLI_PAYLOADS.forEach(p => classifier.learn(p.toLowerCase(), 'SQLI'));
XSS_PAYLOADS.forEach(p => classifier.learn(p.toLowerCase(), 'XSS'));
NORMAL_PAYLOADS.forEach(p => classifier.learn(p.toLowerCase(), 'NORMAL'));

// ======================================

// ======================================


exports.predict = (payload) => {

    try {

        const input = String(payload || '')
            .trim()
            .toLowerCase();

        const result =
            classifier.categorize(input);

        console.log(
            'AI RESULT:',
            result
        );

        // ==========================
        // WARNING
        // ==========================

        if (
            result === 'SQLI' ||
            result === 'XSS'
        ) {

            console.log(
                `AI RESULT: WARNING (${result})`
            );

            return 'WARNING';
        }

        // ==========================
        // NORMAL
        // ==========================

        console.log(
            'AI RESULT: NORMAL'
        );

        return 'NORMAL';

    }
    catch (err) {

        console.error(
            'AI Error:',
            err
        );

        return 'NORMAL';
    }

};

// exports.predict = (payload) => {
//     try {
//         const input = String(payload).toLowerCase();
        
//         // Lấy danh sách xác suất của từng nhãn
//         const probs = classifier.probabilities(input);

//         // Sắp xếp theo thứ tự xác suất giảm dần (Cao nhất đứng đầu)
//         probs.sort((a, b) => b.probability - a.probability);
        
//         console.log('AI PROBABILITIES:', probs);

//         // LẤY PHẦN TỬ ĐẦU TIÊN (CÓ ĐỘ TIN CẬY CAO NHẤT)
//         const best = probs[0];

//         // LOGIC: Chỉ trả về nhãn tấn công nếu độ tin cậy > 60%
//         if (best && best.category !== 'NORMAL' && best.probability > 0.60) {
//             console.log('AI RESULT:', best.category, '(Confidence:', best.probability.toFixed(2) + ')');
//             return best.category;
//         }

//         console.log('AI RESULT: NORMAL (Safe/Low Confidence)');
//         return 'NORMAL';

//     } catch (err) {
//         console.error('AI Error:', err);
//         return 'NORMAL';
//     }
// };