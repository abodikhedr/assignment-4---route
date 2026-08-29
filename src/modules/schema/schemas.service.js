const { connection } = require("../../DB/connectionDB");

const addCategoryToProducts=async(req,res,next)=>{
    const query=`alter table products add column category varchar(200)`
    try {
    const [result]=await connection.execute(query)
        return res.status(200).json({message:"category added successfully"})
    } catch (error) {
        if (error?.errno==1060) {
        res.status(400).json({message:"category already exist"})
            
        }
        res.status(400).json({error})
    }
}

const removeCategoryFromProducts=async(req,res,next)=>{
    const query=`alter table products drop column category`
    try {
    const [result]=await connection.execute(query)
        return res.status(200).json({message:"category removed successfully"})
    } catch (error) {
        if (error?.errno==1091) {
        res.status(400).json({message:"category doesnt exist"})
            
        }
        res.status(400).json({error})
    }
}

const ChangeContactNumberToVarchar15=async(req,res,next)=>{
    const query=`alter table suppliers modify ContactNumber varchar(15)`
    try {
    const [result]=await connection.execute(query)
        return res.status(200).json({message:"contact number changed successfully"})
    } catch (error) {
        res.status(400).json({error})
    }
}

const addNotNullToProductName=async(req,res,next)=>{
    const query=`alter table products modify ProductName varchar(200) not null`
    try {
    const [result]=await connection.execute(query)
        return res.status(200).json({message:"product name changed successfully"})
    } catch (error) {
        res.status(400).json({error})
    }
}



module.exports={addCategoryToProducts,
    removeCategoryFromProducts,
    ChangeContactNumberToVarchar15,
    addNotNullToProductName}