import express from 'express'
const app = express()

const PORT = process.env.PORT || 8000
app.use(express.json())

app.get('/', (req,res)=>{
    return res.status(200).json({
        message:"server is Online",
        sucess:"true"
    })
})
app.listen(PORT,()=>{
    console.log(`server is on http://localhost:${PORT}`);
    
})