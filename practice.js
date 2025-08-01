

            const express= require('express')
            const mongoose=require('mongoose');
            const cors=require('cors')
            
            
            const app=express();
            const PORT=4000;
            
            
            const MONGO_URI='mongodb://localhost:27017/student'
            app.use(cors());
            app.use(express.json());
            const connectDb=async()=>{
                try{
                    await mongoose.connect(MONGO_URI);
                    console.log('connected to MongoDB');
                }catch(err){
                    console.log('Error connecting to MongoDB',err)
                    process.exit(1);
                }
                        }
                      
         const studentSchema=new mongoose.Schema({
                id:{
                    type:Number,
                    required:true
                },
                name:{
                    type:String,
                    required:true
                },
                age:{
                    type:Number,
                    required:true

                }
            })
                    
                        const student=mongoose.model('student',studentSchema);
                        app.post('/students',async(req,res)=>{
                            try{
                                const{id,name,age}=req.body;
                                const student=new Exp ({id,name,age})
                                await student.save();
                                res.status(201).json(student);
            
                            }
                            catch(error){
                                    console.error('Error student',error)
                                    res.status(500).json({error:'Internal server error'})
                            }
                        })
            
                         app.get('/students', async(req, res) => {
                          try{
                            const student=await student.find();
                            res.json(student)
                          }
                          catch(error){
                            console.log('Error fetching in student',error)
                            res.sendStatus(500).json({error:'Internal server error'})
                          }
                             });
            
            
            
            
            
            
            
            
            
            connectDb().then(()=>{
            app.listen(PORT,3000,()=>{
                console.log(`server is running on http://localhost:${PORT}`)
            })
            })