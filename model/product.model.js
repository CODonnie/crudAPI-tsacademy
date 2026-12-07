import mongoose from "mongoose";


const ProductSchema = mongoose.Schema(
    {
        name: {
            type: "String",
            required: [true, "name of product required"],
        },
        quantity: {
            type: Number,
            required: true,
            default: 0,
        },
        price: {
            type: Number,
            required: true,
            default: 0,
        }
    },
    {
        timestamps: true,
    }
)

const Product = mongoose.model("Product", ProductSchema);

export default Product;
