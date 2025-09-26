const mongoose = require('mongoose');
const Schema = mongoose.Schema;
onst BBlogPost = new Schema({
    title : String,
    body : String,
    date : Date,

});
module.exports =mongoose.model('Blog',BlogPost);