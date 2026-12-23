const mongoose =
require('mongoose');

const LogSchema =
new mongoose.Schema({

    ip:String,

    country:String,

    city:String,

    target:String,

    type:String,

    source:String,

    payload:String,

    status:String,

    time:Date

});

module.exports =
mongoose.model(
    'Log',
    LogSchema
);