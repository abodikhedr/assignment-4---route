const { connection } = require("../../DB/connectionDB");



const createSupplier=async(req,res,next)=>{
    const {name,number}=req.body
    const query=`insert into suppliers(SupplierName,ContactNumber) values(?,?)`
    try {
        const [result]= await connection.execute(query,[name,number])
        if (result?.affectedRows>0) {
            return res.status(201).json({message:"supplier created successfully"})
        }
        res.status(500).json({message:"failed to create supplier"})
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
    
}

const retrieveAllSuppliers=async(req,res,next)=>{
    const query=`select * from suppliers`
    try {
        const [result]= await connection.execute(query)
        if (result?.length==0) {
            return res.status(200).json({message:"no suppliers found"})
        }
        return res.status(200).json(result)
        
        
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const updateSupplier=async(req,res,next)=>{
    const {name,number,id}=req.body || req.query
    const query=`update suppliers set SupplierName=coalesce(?,SupplierName), ContactNumber=coalesce(?,ContactNumber) where SupplierID=?`
    try {
        const [result]= await connection.execute(query,[name ?? null,number ?? null,id])
        if (result?.affectedRows ==0) {
            return res.status(500).json({message:"supplier not found"})
        }
        res.status(200).json({message:"supplier updated successfully"})
    } catch (error) {
        return res.status(400).json({ error:error.message })
    }
}

const deleteSupplier=async(req,res,next)=>{
const {id}=req.body || req.query
    const query=`delete from suppliers where SupplierID=?`
    try {
        const [result]= await connection.execute(query,[id])
        if (result?.affectedRows ==0) {
            return res.status(500).json({message:"supplier not found"})
        }
        res.status(200).json({message:"supplier deleted successfully"})
    } catch (error) {
        return res.status(400).json({ error:error.message })
        
    }
}

const retrieveSuppliersWithLetterF=async(req,res,next)=>{
    const query=`SELECT * FROM suppliers WHERE suppliers.SupplierName LIKE "f%"`
    try {
    const [result]= await connection.execute(query)
    res.status(200).json(result)
} catch (error) {
        return res.status(400).json({ error:error.message })
}
}



module.exports={createSupplier,
    retrieveAllSuppliers,
    updateSupplier,
    deleteSupplier,
    retrieveSuppliersWithLetterF
}


