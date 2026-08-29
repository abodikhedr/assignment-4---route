const { connection } = require("../../DB/connectionDB");

const recordSale = async (req, res, next) => {
    const { ProductID, QuantitySold, SaleDate } = req.body
    const insertQuery = `insert into sales(ProductID,QuantitySold,SaleDate) values(?,?,?);`
    const updateQuery = `update products set StockQuantity=StockQuantity-? where ProductID=? and StockQuantity>=?`
    const StockQuantity=`select StockQuantity from products where ProductID=?`

    try {
        const [stock] = await connection.execute(StockQuantity,[ProductID])
        const [updateResult] = await connection.execute(updateQuery, [QuantitySold, ProductID, QuantitySold])
        
        if (updateResult?.affectedRows == 0) {
            if (stock?.length==0) {
            return res.status(404).json({ message: "product not found" });
            }

            if (stock[0].StockQuantity<QuantitySold) {
                return res.status(404).json({ message: "insuffcient stock" });
            }
            return res.status(404).json({ message: "product not found" });
        }
        const [insertResult] = await connection.execute(insertQuery, [ProductID, QuantitySold, SaleDate ?? new Date()])
        return res.status(200).json({message:"sales recorded successfully"})

    } catch (error) {
        return res.status(400).json({ error:error.message })
    }

}

const retrieveAllSales = async (req, res, next) => {
    const query=`select * from sales`
    try {
        const [result]= await connection.execute(query)
        if (result?.length==0) {
            return res.status(200).json({message:"no sales found"})
        }
        return res.status(200).json(result)
        
        
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const retrieveSalesForProduct = async (req, res, next) => {
    const {id}=req.body || req.query
    const query=`select * from sales where ProductID =? `
    try {
        const [result]= await connection.execute(query,[id])
        if (result?.length==0) {
            return res.status(200).json({message:"no sales or product found"})
        }
        return res.status(200).json(result)
        
        
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const retrieveAllQuantitiesSold=async (req,res,next)=>{
const query=`
SELECT
    products.ProductID,
    products.ProductName,
    products.StockQuantity,
    SUM(sales.QuantitySold) AS totalQuantitySold
FROM
    products
LEFT JOIN sales ON sales.ProductID = products.ProductID
GROUP BY
    products.ProductID
`
try {
    const [result]= await connection.execute(query)
    res.status(200).json(result)
} catch (error) {
        return res.status(400).json({ error:error.message })
}
}

const retrieveAllSalesWithProductNameQuantitySoldSaleDate=async(req,res,next)=>{
    const query=`SELECT products.ProductName,sales.QuantitySold,sales.SaleDate FROM products RIGHT JOIN sales on products.ProductID=sales.ProductID`
    try {
    const [result]= await connection.execute(query)
    if (result?.length==0) {
    res.status(200).json({message:"no sales made"})
        
    }
    res.status(200).json(result)
} catch (error) {
        return res.status(400).json({ error:error.message })
}
}

module.exports = {
    recordSale,
    retrieveAllSales,
    retrieveSalesForProduct,
    retrieveAllQuantitiesSold,
    retrieveAllSalesWithProductNameQuantitySoldSaleDate
}