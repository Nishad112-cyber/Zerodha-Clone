const {Schema}= require("mongoose");

const OrderSchema= new Schema({
    
     name: String,
    price: Number,
    percent: String,
    isDown: Boolean,
    qty: Number,
     mode: String,

     userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
  
})

module.exports= {OrderSchema};