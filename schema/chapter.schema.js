
import mongoose from "mongoose";


const chapterSchema = new mongoose.Schema({
  chapter_name:{
    english:{
      type:String,
      required:true
    },
  hindi:{
    type:String,
    required:true
  }
},

chapter_title:{
    english:{
      type:String,
      required:true
    },
  hindi:{
    type:String,
    required:true
  }
},

subject_name:{
  english:{
      type:String,
      required:true
  },
  hindi:{
      type:String,
      required:true
  }
},
class_name:{
  type:Number,
  required:true
},

subjectId:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"subject"
 },

    chapter_number:{
        type: Number,
        required:true,
     },
     
     chapterOrder:{
     type:Number,
     default:1
     },

     chapter_image:{
     type:String,
     default:null
     },

    new:{
      type:Boolean,
      default:false
    },
    isChapAvailable:{
      type:Boolean,
      default:false
    },

    level:[{
type:mongoose.Schema.Types.ObjectId,
ref:"level"
    }],

    notes:{
      _id:false,
      english:{
        type:String,
        default:null
      },
      hindi:{
        type:String,
        default:null
      },
      
      isPremium:{
        type:Boolean,
        default:false
      }
    },

     mindmaps:{
      _id:false,
      english:{
        type:String,
        default:null
      },
      hindi:{
        type:String,
        default:null
      },
       isPremium:{
        type:Boolean,
        default:false
      }      
    },
    chapterOrder:{
      type:Number,
      default:null
    }

},{timestamps:true})

const chapterModel= mongoose.model("chapter", chapterSchema);

export default chapterModel;