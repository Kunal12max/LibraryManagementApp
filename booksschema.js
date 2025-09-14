const mongodb =require('mongodb')
const mongoose =require('mongoose')
const bookSchema =new mongoose.Schema({
    name:{
        type:String,
        required:true
    }
    ,author:{
        type:String
    ,required:true
    },
    Page:{
        type:Number
        ,required:true
    },
    Availablity:{
        type:Boolean,
        enum:['True','False']
        ,required:true
    },
    Issue:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    }

})
const Book = mongoose.model('Book',bookSchema);
module.exports =Book;
