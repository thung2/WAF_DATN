// module.exports = [

//     /<script.*?>.*?<\/script>/i,

//     /alert\s*\(/i,

//     /onerror\s*=/i,

//     /onload\s*=/i,

//     /javascript:/i,

//     /<svg/i,

//     /<img/i,

//     /document\.cookie/i
// ];


// backend/src/rules/xssRules.js

module.exports = [

    // =========================
    // SCRIPT TAG
    // =========================

    /<script\b/i,
    /<\/script>/i,
    /<script.*?>.*?<\/script>/i,
    /<script[^>]*>/i,
    /<script\s+src/i,
    /<script\s+type/i,
    /<script\s+language/i,
    /<script\s*>/i,
    /<script\/>/i,
    /<\/script\s*>/i,

    // =========================
    // JAVASCRIPT URI
    // =========================

    /javascript:/i,
    /javascript\s*:/i,
    /vbscript:/i,
    /data:text\/html/i,
    /data:text\/javascript/i,
    /data:application\/x-javascript/i,
    /mocha:/i,
    /livescript:/i,
    /about:/i,
    /feed:/i,

    // =========================
    // EVENT HANDLERS
    // =========================

    /onerror\s*=/i,
    /onload\s*=/i,
    /onclick\s*=/i,
    /ondblclick\s*=/i,
    /onmouseover\s*=/i,
    /onmouseout\s*=/i,
    /onmousemove\s*=/i,
    /onmouseenter\s*=/i,
    /onmouseleave\s*=/i,
    /onfocus\s*=/i,
    /onblur\s*=/i,
    /onchange\s*=/i,
    /onsubmit\s*=/i,
    /onkeydown\s*=/i,
    /onkeyup\s*=/i,
    /onkeypress\s*=/i,
    /ontoggle\s*=/i,
    /onstart\s*=/i,
    /onabort\s*=/i,
    /onresize\s*=/i,

    // =========================
    // JS FUNCTIONS
    // =========================

    /alert\s*\(/i,
    /confirm\s*\(/i,
    /prompt\s*\(/i,
    /eval\s*\(/i,
    /settimeout\s*\(/i,
    /setinterval\s*\(/i,
    /function\s*\(/i,
    /atob\s*\(/i,
    /btoa\s*\(/i,
    /fromcharcode\s*\(/i,

    // =========================
    // DOM ACCESS
    // =========================

    /document\.cookie/i,
    /document\.write/i,
    /document\.location/i,
    /document\.domain/i,
    /window\.location/i,
    /window\.open/i,
    /localstorage/i,
    /sessionstorage/i,
    /innerhtml/i,
    /outerhtml/i,

    // =========================
    // DANGEROUS TAGS
    // =========================

    /<img/i,
    /<svg/i,
    /<iframe/i,
    /<object/i,
    /<embed/i,
    /<body/i,
    /<video/i,
    /<audio/i,
    /<marquee/i,
    /<details/i,
    /<meta/i,
    /<link/i,
    /<style/i,
    /<form/i,
    /<input/i,

    // =========================
    // ENCODED XSS
    // =========================

    /%3cscript/i,
    /%3cimg/i,
    /%3csvg/i,
    /%3ciframe/i,
    /&#x/i,
    /&#\d+/i,
    /&#x3c/i,
    /&#60/i,
    /%253c/i,
    /%2522/i

];