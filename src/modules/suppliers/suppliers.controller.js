const {Router}=require("express")
const { createSupplier, retrieveAllSuppliers, updateSupplier, deleteSupplier, retrieveSuppliersWithLetterF } = require("./suppliers.service")
const suppliersRouter=Router()


suppliersRouter.post("/create",createSupplier)

suppliersRouter.get("/retrieveAll",retrieveAllSuppliers)

suppliersRouter.patch("/update",updateSupplier)

suppliersRouter.delete("/delete",deleteSupplier)

suppliersRouter.get("/suppliersWithF",retrieveSuppliersWithLetterF)

module.exports={suppliersRouter}