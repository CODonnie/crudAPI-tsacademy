
class ProductController {
    // In-memory storage
    products = [];

    // Create product
    createProduct(req, res) {
        const { name, quantity, price } = req.body;

        const newProduct = {
            id: Date.now().toString(),
            name,
            quantity: quantity ?? 0,
            price: price ?? 0,
        };

        this.products.push(newProduct);

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: newProduct,
        });
    }

    // Get product by ID
    getProductById(req, res) {
        const { id } = req.params;

        const product = this.products.find(
            (product) => product.id === id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: product,
        });
    }

    // Get all products
    getAllProducts(req, res) {
        return res.status(200).json({
            success: true,
            total: this.products.length,
            data: this.products,
        });
    }

    // Update product
    updateProduct(req, res) {
        const { id } = req.params;
        const { name, quantity, price } = req.body;

        const product = this.products.find(
            (product) => product.id === id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        if (name !== undefined) product.name = name;
        if (quantity !== undefined) product.quantity = quantity;
        if (price !== undefined) product.price = price;

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product,
        });
    }

    // Delete product
    deleteProduct(req, res) {
        const { id } = req.params;

        const productIndex = this.products.findIndex(
            (product) => product.id === id
        );

        if (productIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        const deletedProduct = this.products.splice(productIndex, 1)[0];

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct,
        });
    }
}

export default new ProductController();

