const { connection } = require("../../DB/connectionDB");


const createProduct=async(req,res,next)=>{
    const {name,price,StockQuantity,SupplierID}=req.body
    const query=`insert into products(ProductName,Price,StockQuantity,SupplierID) values(?,?,?,?)`
    try {
        const [result]= await connection.execute(query,[name,price,StockQuantity,SupplierID])
        if (result?.affectedRows>0) {
            return res.status(201).json({message:"product created successfully"})
        }
        return res.status(500).json({message:"failed to create product"})
    } catch (error) {
        if (error?.errno==1452) {
            return res.status(400).json({message:"failed to create product (supplier doesnt exist)"})
        }
        return res.status(400).json({ error })
    }
    
}

const retrieveALLProducts=async(req,res,next)=>{
    const query=`select * from products`
    try {
        const [result]= await connection.execute(query)
        if (result?.length==0) {
            return res.status(200).json({message:"no products found"})
        }
        return res.status(200).json(result)
        
        
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const retrieveByID=async(req,res,next)=>{
    const {id}=req.body || req.query
    const query=`select * from products where ProductID =? `
    try {
        const [result]= await connection.execute(query,[id])
        if (result?.length==0) {
            return res.status(200).json({message:"no products found"})
        }
        return res.status(200).json(result)
        
        
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const updateProduct=async(req,res,next)=>{
    const {name,price,StockQuantity,SupplierID,id}=req.body || req.query
    const query=`update products set 
    ProductName=coalesce(?,ProductName),
    Price=coalesce(?,Price),
    StockQuantity=coalesce(?,StockQuantity),
    SupplierID=coalesce(?,SupplierID)
    where ProductID =?`

    try {
        const [result]= await connection.execute(query,[name ?? null,price ?? null,StockQuantity ?? null,SupplierID ?? null,id])
        if (result?.affectedRows ==0) {
            return res.status(500).json({message:"product not found"})
        }
        res.status(200).json({message:"product updated successfully"})
    } catch (error) {
        if (error?.errno==1452) {
            return res.status(400).json({ message:"supplier id not found" })
        }
        return res.status(400).json({ error })
    }
}

const DeleteProduct=async(req,res,next)=>{
    const {id}=req.body || req.query
    const query=`delete from products where ProductID=?`
    try {
        const [result]= await connection.execute(query,[id])
        if (result?.affectedRows ==0) {
            return res.status(500).json({message:"product not found"})
        }
        res.status(200).json({message:"product deleted successfully"})
    } catch (error) {
        return res.status(400).json({ error:error.message })
        
    }
}

const highstStockProduct=async(req,res,next)=>{
    const query=`SELECT *  FROM products ORDER BY products.StockQuantity DESC LIMIT 1`
    try {
    const [result]= await connection.execute(query)
    res.status(200).json(result)
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const productsNeverSold=async(req,res,next)=>{
    const query=`SELECT products.* FROM products left JOIN sales on products.ProductID = sales.ProductID WHERE sales.SaleID is null`
    try {
    const [result]= await connection.execute(query)
    if (result?.length==0) {
        return res.status(400).json({ message:"all products have at least one sale" })
        
    }
    res.status(200).json(result)
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

module.exports={
    createProduct,
    retrieveALLProducts,
    retrieveByID,
    updateProduct,
    DeleteProduct,
    highstStockProduct,
    productsNeverSold

}