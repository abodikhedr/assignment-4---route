const sql=require("mysql2/promise")


let connection= sql.createPool({
    host:"127.0.0.1",
    port:"3306",
    user:"root",
    password:"root",
    database:"retail_store",
    waitForConnections:true,
    queueLimit:0,
    connectionLimit:4
})

async function connectdb(app,port) {
    try {
        const [result]=await connection.execute("select 1+1 as result")
        console.log("database connected successfully");

        app.listen(port,()=>{
            console.log(`server running on port ${port}`);
        })

    } catch (error) {
        console.log("database failed to connect");
        process.exit(1)
    }
    
}

module.exports={
    connection,connectdb
}