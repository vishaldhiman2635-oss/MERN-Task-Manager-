import express from 'express'; import cors from 'cors'; import mongoose from 'mongoose'; import dotenv from 'dotenv';
dotenv.config(); const app=express(); app.use(cors()); app.use(express.json());
const schema=new mongoose.Schema({text:{type:String,required:true,trim:true}},{timestamps:true});
const Item=mongoose.model('Item',schema);
app.get('/api/items',async(req,res)=>{try{res.json(await Item.find().sort({createdAt:-1}))}catch(e){res.status(500).json({error:e.message})}});
app.post('/api/items',async(req,res)=>{try{const item=await Item.create({text:req.body.text});res.status(201).json(item)}catch(e){res.status(400).json({error:e.message})}});
app.delete('/api/items/:id',async(req,res)=>{try{await Item.findByIdAndDelete(req.params.id);res.json({ok:true})}catch(e){res.status(400).json({error:e.message})}});
mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log('API running'))).catch(e=>console.error('MongoDB connection failed:',e.message));