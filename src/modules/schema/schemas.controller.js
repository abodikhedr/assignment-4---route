const {Router}=require("express")
const { addCategoryToProducts, removeCategoryFromProducts, ChangeContactNumberToVarchar15, addNotNullToProductName } = require("./schemas.service")
const schemasRouter=Router()

schemasRouter.post("/addCategory",addCategoryToProducts)

schemasRouter.post("/removeCategory",removeCategoryFromProducts)

schemasRouter.post("/ChangeContactNumber",ChangeContactNumberToVarchar15)

schemasRouter.post("/addNotNullToName",addNotNullToProductName)






module.exports={schemasRouter}