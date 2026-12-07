import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const conn = await mongoose.connect("mongodb+srv://ordudesigns_db_user:dm1H7TbvEhTvSoLi@tsacademy.0gyqced.mongodb.net/");
        console.log(`database connected successfully - ${conn.connection.host}`);
    } catch(error){
        console.log(`Error connecting to database - ${error}`);

        process.exit(1);
    }
}

export default connectDb;
