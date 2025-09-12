import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { selectAllProducts, selectProductsStatus } from "../components/features/products/productSlice.js";
import fetchProductsDummy from "../components/features/products/productThunk.js";
import { removeProductFromCart, updateProductQuantity } from "../components/features/customer/customerSlice.js";
import CartControls from "../components/commons/shoppingCard/CardControls.jsx";
import CartItem from "../components/commons/shoppingCard/CardItem.jsx";
import CartSummary from "../components/commons/shoppingCard/CardSumary.jsx";


const ShoppingCartPage = () => {
    const dispatch = useDispatch();
    // Select cart items from customer slice
    const cartItems = useSelector((state) => state.customer.shoppingCart);
    // Select product details from products slice
    const products = useSelector(selectAllProducts);
    const productsStatus = useSelector(selectProductsStatus);
    // State for selected items (for checkboxes)
    const [selectedItems, setSelectedItems] = useState([]);

    // Fetch product details when the component mounts or cart items change
    useEffect(() => {
        const loadCart = async () => {
            if (productsStatus === "idle") {
                try {
                    const token = localStorage.getItem("token");
                    const cart = await fetchShoppingCartAPI(token);

                    // Dispatch Redux action to store cart items
                    dispatch(setCartItems(cart));

                    // Now fetch product details
                    if (cart.length > 0) {
                        const productIds = cart.map((item) => item.productId);
                        dispatch(fetchProducts(productIds));
                    }
                } catch (error) {
                    console.error("Failed to load cart:", error);
                }
            }
        };

        loadCart();
    }, [dispatch, productsStatus]);

    // Map cart items to include product details
    const cartWithDetails = cartItems
        .map((cartItem) => {
            const product = products.find((p) => p.id === cartItem.productId);
            if (!product) return null;
            return {
                ...cartItem,
                name: product.name,
                price: product.price,
                img: product.img,
                // selectedColor is the exact variant stored in cart (used for identity)
                selectedColor: cartItem.color ?? null,
                // displayColor is what we show if no explicit color was chosen
                displayColor: cartItem.color ?? (Array.isArray(product.colors) ? product.colors[0] : null),
                shopId: product.shopId,
                shopName: `Shop ${product.shopId}`,
                shopImg: "https://ui-avatars.com/api/?background=random&name=Shop",
            };
        })
        .filter((item) => item !== null);

    // Calculate total and saved amounts for selected items only
    const selectedCartItems = cartWithDetails.filter((item) => selectedItems.includes(`${item.productId}-${item.selectedColor || 'default'}`));
    const total = selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const saved = 0; // Placeholder: Add logic for discounts or savings if needed

    // Handle select all checkbox
    const handleSelectAll = () => {
        if (selectedItems.length === cartWithDetails.length) {
            setSelectedItems([]); // Deselect all
        } else {
            setSelectedItems(cartWithDetails.map((item) => `${item.productId}-${item.selectedColor || 'default'}`)); // Select all (per color)
        }
    };

    // Handle individual item selection
    const handleSelectItem = (productId, color = null) => {
        const key = `${productId}-${color || 'default'}`;
        setSelectedItems((prev) =>
            prev.includes(key)
                ? prev.filter((id) => id !== key)
                : [...prev, key]
        );
    };

    // Handle bulk delete
    const handleBulkDelete = () => {
        selectedItems.forEach((key) => {
            const [idPart, ...colorParts] = key.split("-");
            const productId = Number(idPart);
            const colorJoined = colorParts.join("-");
            const color = colorJoined && colorJoined !== "default" ? colorJoined : null;
            dispatch(removeProductFromCart({ productId, color }));
        });
        setSelectedItems([]); // Clear selection
    };

    return (
        <div className="container mx-auto px-4 py-6">
            {productsStatus === "loading" && <p className="text-sm text-gray-600">Loading cart...</p>}
            {productsStatus === "failed" && <p className="text-sm text-red-600">Error loading cart.</p>}
            {productsStatus !== "loading" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                        <CartControls
                            cartCount={cartWithDetails.length}
                            onSelectAll={handleSelectAll}
                            isAllSelected={selectedItems.length === cartWithDetails.length && cartWithDetails.length > 0}
                            onBulkDelete={handleBulkDelete}
                        />
                        {cartWithDetails.length > 0 ? (
                            <div className="space-y-4">
                                {cartWithDetails.map((item) => (
                                    <CartItem
                                        key={`${item.productId}-${item.selectedColor || 'default'}`}
                                        item={item}
                                        isSelected={selectedItems.includes(`${item.productId}-${item.selectedColor || 'default'}`)}
                                        onSelect={() => handleSelectItem(item.productId, item.selectedColor || null)}
                                        onQuantityChange={(quantity) =>
                                            dispatch(updateProductQuantity({ productId: item.productId, quantity, color: item.selectedColor || null }))
                                        }
                                        onDelete={() => dispatch(removeProductFromCart({ productId: item.productId, color: item.selectedColor || null }))}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">Your cart is empty.</p>
                        )}
                    </div>
                    <aside className="lg:col-span-1">
                        <CartSummary
                            total={total.toFixed(2)}
                            saved={saved.toFixed(2)}
                            selectedCount={selectedCartItems.length}
                            selectedItemsDetails={selectedCartItems}
                        />
                    </aside>
                </div>
            )}
        </div>
    );
};

export default ShoppingCartPage;