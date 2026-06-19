import express from"express";
import { userRouter } from "./routes/user.route.js";
import 'dotenv/config'

// hold express on variale
const app = express();
const PORT = process.env.PORT ??5000

//some important middleware 
// app.use()
app.use(express.json())  //
// {
//     "name":"shikhar";
//     "age":18
// }
// {
//     name:"shikhar";
//     age:18;
// }

app.use(express.urlencoded({ extended:true}));
//url = http://localhost:300?name="shikhar"&age='22
// {
//     name:"shikhar";
//     age:'22';
// }

//checkpoint
//health routes


app.use('/user',userRouter)








app.get('/',(req,res)=>{

    res.send("hello world")
})



app.listen(PORT,()=>{
    console.log(`server is runnning at ${PORT}`);
})