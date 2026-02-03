const mongoose =  require('mongoose');
const user = require('./user');

const requestSchema = new mongoose.Schema({
    fromUser:{
        type:mongoose.Schema.Types.ObjectId,require:true,
        ref:user
    },
    toUser:{
        type:mongoose.Schema.Types.ObjectId,require:true,
        ref:user
    },
    status:{
       type:String,enum:['intrested','rejected','accepted','ignored'],
       message:`{VALUE} is incorred status type`
    }    
}, {timestamps:true})


const request = new mongoose.model('request',requestSchema);
module.exports = request;