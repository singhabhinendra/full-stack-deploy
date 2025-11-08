import express from 'express';
import cors from 'cors';

const app=express();
app.use(cors());
app.use(express.json());

//API route
app.get("/api/message",(req,res)=>{
    res.json({message:"Hello from the server!"});
});

const PORT=4800;
app.listen(PORT,()=>console.log(`Server running at http://localhost:${PORT}`));