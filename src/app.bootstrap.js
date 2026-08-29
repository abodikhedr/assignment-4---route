const express= require("express")
const { connectdb, connection } = require("./DB/connectionDB")
const { productsRouter } = require("./modules/products/products.controller")
const { suppliersRouter } = require("./modules/suppliers/suppliers.controller")
const { salesRouter } = require("./modules/sales/sales.controller")
const { schemasRouter } = require("./modules/schema/schemas.controller")
const app=express()
const port=3000



const bootstrap=()=>{
connectdb(app,port)
app.use(express.json())
app.use("/products",productsRouter)
app.use("/suppliers",suppliersRouter)
app.use("/sales",salesRouter)
app.use("/schemas",schemasRouter)

app.use("{/*demo}",(req,res,next)=>{
    res.status(404).json({message:`url:${req.originalUrl} with method:${req.method} not found`})
    
})

}

module.exports={bootstrap}