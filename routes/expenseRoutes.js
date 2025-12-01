const express=require('express');
const expenseController=require('../controller/expenseController');
const router=express.Router();


router.post('/add',expenseController.addExpenses);
router.get('/',expenseController.getAllExpenses);
router.delete('/delete/:id',expenseController.deleteExpense);
router.put('/update/:id',expenseController.updateExpense);


module.exports=router;