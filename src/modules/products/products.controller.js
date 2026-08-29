const {Router}=require("express")
const productsRouter=Router()
const { createProduct, retrieveALLProducts, retrieveByID, updateProduct, DeleteProduct, highstStockProduct, productsNeverSold } = require("./products.service")

productsRouter.post("/create",createProduct)

productsRouter.get("/retrieveAll",retrieveALLProducts)

productsRouter.get("/retrieve",retrieveByID)

productsRouter.patch("/update",updateProduct)

productsRouter.delete("/delete",DeleteProduct)

productsRouter.get("/highstStock",highstStockProduct)

productsRouter.get("/productsNeverSold",productsNeverSold)



module.exports={productsRouter}