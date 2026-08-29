const {Router}=require("express")
const { recordSale, retrieveAllSales, retrieveSalesForProduct, retrieveAllQuantitiesSold, retrieveAllSalesWithProductNameQuantitySoldSaleDate } = require("./sales.service")

const salesRouter=Router()

salesRouter.post("/record",recordSale)

salesRouter.get("/retrieveAll",retrieveAllSales)

salesRouter.get("/retrieveProduct",retrieveSalesForProduct)

salesRouter.get("/totalSoldquantities",retrieveAllQuantitiesSold)

salesRouter.get("/retrieveAllSales",retrieveAllSalesWithProductNameQuantitySoldSaleDate)

module.exports={salesRouter}