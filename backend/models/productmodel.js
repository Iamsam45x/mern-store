import mongoose, { Schema } from "mongoose";

const productschema = new mongoose.Schema({
          name:{
                    type:String,
                    required:true
          },
          price:{
                    type:Number,
                    requred:true
          },
          image:{
                    type:String,
                    requred:true
          }
},{
          timestamps : true // createdat and updatedat
});

const Product = mongoose.model('Product', productschema)

export default Product;