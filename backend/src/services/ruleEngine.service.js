




// backend/src/services/ruleEngine.service.js
const sqlRules =
require('../rules/sqlRules');

const xssRules =
require('../rules/xssRules');

exports.run = (payload = '') => {

    const text =

        String(payload)

        .toLowerCase();



    // =====================
    // XSS FIRST
    // =====================

    for (let rule of xssRules) {

        if (rule.test(text)) {

            return {

                isAttack: true,

                type: 'XSS'
            };
        }
    }



    // =====================
    // SQLi
    // =====================

    for (let rule of sqlRules) {

        if (rule.test(text)) {

            return {

                isAttack: true,

                type: 'SQLi'
            };
        }
    }



    // =====================
    // RCE
    // =====================

    if (

        text.includes('&&') ||

        text.includes(';') ||

        text.includes('/bin/bash') ||

        text.includes('whoami')

    ) {

        return {

            isAttack: true,

            type: 'RCE'
        };
    }



    return {

        isAttack: false,

        type: 'Normal'
    };
};