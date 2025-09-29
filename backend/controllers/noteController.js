import Note from "../models/Note.js";

export const getNotes=async(req,res)=>{
    try{
        const notes=await Note.find({user:req.user._id}).sort({createdAt:-1});
        res.json(notes);
    }catch{
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}


export const createNote=async(req,res)=>{
    try{
        const {title,content}=req.body;
        if(!title || !content){
            return res.status(400).json({message:"title and content are required"})
        }

        const note=await Note.create({
            user:req.user._id,
            title,
            content,
        });
        res.status(201).json(note);
    }catch{
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}

export const updateNote=async(req,res)=>{
    try{
        const note=await Note.findById(req.params.id);

        if(!note){
            return res.status(404).json({message:"Note not found"});
        }
        if(note.user.toString() !== req.user._id.toString()){
            return res.status(401).json({message:"Not Authorized"});
        }

        note.title=req.body.title || note.title;
        note.content=req.body.content || note.content;

        const updatedNote=await note.save();
        res.json(updatedNote)
    }catch{
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
};


export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: "Note not found" });
    if (note.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    await note.deleteOne();
    res.json({ message: "Note removed" });
  } catch{
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
};