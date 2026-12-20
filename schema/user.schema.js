import mongoose from "mongoose";

const userSchema =   mongoose.Schema({
first_name:{
        type:String,
       required:true
    },
    last_name:{
        type:String,
       required:true
    },
    email:{
        type:String,
       required:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    age:{
        type:Number,
        required:true
    },
    avatar:{
        _id:false,
       id:{
        type:Number,
        required:true
       },
       bgcolor:{
        type:String,
        required:true
       }
    },
    
    isAdmin:{
     type:Boolean,
     default:false,
     select:false
    },

    userPreference:{
        _id:false,
         language:{
            type:String,
            enum:['english','hindi'],
           required:true
         },
         class_name:{
            type:Number,
           required: true
         },
         heardFrom:{
            type:String,
           required:true
         },
         time:{
            type:String,
           required:true
         },
         sound:{
            type:Boolean,
            default:true
         },

         notification:{
            type:Boolean,
            default:true
         }


    },
     hearts:{
        type:Number,
        min:0,
        max:5,
        default:0,
       required:true
    },
    HEP:{
        type:Number,
        required:true
    },
    questionAttempt:{
        type:Number,
        required:true
    },
 recommendedChapter:{
 type:[
    {
    type:mongoose.Schema.Types.ObjectId,
    ref:"chapter",
  },
],
required:true
 },
    courseCompleted:{
        type:Array,
        required:true,
        default:[]
    },
    
    isPremium:{
        type:Boolean,
        required:true
    },

    premium_expires_at:{
       type:Date,
       default:null
    }

    
},{timestamps:true})

const userModel =  mongoose.model('user', userSchema)
export default userModel;