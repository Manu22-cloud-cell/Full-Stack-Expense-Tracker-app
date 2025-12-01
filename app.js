const express=require('express');
const db=require('./utils/db-connection');
const expenseModel=require('./models/expense');
const expenseRouter=require('./routes/expenseRoutes')
const cors=require('cors');

const app=express();

app.use(cors());

app.use(express.json());

app.use('/expenses',expenseRouter);

db.sync({force:true}).then(()=>{
    app.listen(3000,()=>{
    console.log("Server is running on port 3000");
   })
}).catch((err)=>{
    console.log(err);
})

