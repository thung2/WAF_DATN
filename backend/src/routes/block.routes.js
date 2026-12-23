const express =
require('express');

const router =
express.Router();

const controller =
require(
    '../controllers/block.controller'
);

router.get(
    '/',
    controller.getAll
);

router.get(
    '/limit',
    controller.getLimit
);

router.post(
    '/limit',
    controller.setLimit
);

router.delete(
    '/:ip',
    controller.unblock
);

router.delete(
    '/',
    controller.clearAll
);

module.exports =
router;