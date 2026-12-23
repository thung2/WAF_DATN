






// src/services/detect.service.js

// backend/src/services/detect.service.js

const ruleEngine =
require('./ruleEngine.service');

const ai =
require('./ai.service');


// =========================
// DETECT
// =========================

exports.detect = (data = {}) => {

    try {

        // =====================
        // BUILD PAYLOAD
        // =====================

        let payload = '';

        if (typeof data === 'string') {

            payload = data;

        } else {

            payload = JSON.stringify(
                data || {}
            );
        }

        payload =
            payload.toLowerCase();

        console.log(
            'PAYLOAD:',
            payload
        );



        // =====================
        // RULE ENGINE
        // =====================

        const ruleResult =

            ruleEngine.run(
                payload
            );

        if (ruleResult.isAttack) {

            console.log(
                'DETECTED BY RULE:',
                ruleResult.type
            );

            return {

                isAttack: true,

                type:
                    ruleResult.type,

                source:
                    'RULE'
            };
        }



        // =====================
        // AI ENGINE
        // =====================
      

        const aiResult =

            ai.predict(
                payload
            );

        

        console.log(
            'AI RESULT:',
            aiResult
        );

        console.log(
            'RESULT TYPE:',
            typeof aiResult
        );



        // =====================
        // AI SQLI && XSS
    //    if(aiResult === 'SQLI')
    //     {
    //         return {

    //             isAttack:false,

    //             warning:true,

    //             type:'AI-SQLI',

    //             source:'AI'
    //         };
    //     }

    //     if(aiResult === 'XSS')
    //     {
    //         return {

    //             isAttack:false,

    //             warning:true,

    //             type:'AI-XSS',

    //             source:'AI'
    //         };
    //     }

        if(aiResult === 'WARNING')
    {
        return {

        isAttack:false,

        warning:true,

        type:'AI-WARNING',

        source:'AI'
                };
    }


        // =====================
        // NORMAL
        // =====================

        return {

            isAttack:false,

            warning:false,

            type:'Normal',

            source:'NONE'
        };

    } catch (err) {

        console.log(
            'DETECT ERROR:',
            err
        );

        return {

            isAttack: false,

            type: 'ERROR',

            source: 'ERROR'
        };
    }
};