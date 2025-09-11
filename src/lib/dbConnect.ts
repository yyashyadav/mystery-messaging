import mongoose from "mongoose";

type ConnectionObject={
    isConnected?:number;
}
const connection :ConnectionObject={}

async function dbConnect (): Promise<void>{
    if(connection.isConnected){
        console.log('Database already connected to the server');
        return;
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI || '',{dbName:"anonymous-messaging"})

        connection.isConnected=db.connections[0].readyState;
        console.log("Database connected successfully");
    } catch (err) {
        console.log("Database failed to connect :" ,err);
        process.exit(1);
    }
}

export default dbConnect;