// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import CartControls from "../components/commons/shoppingCard/CardControls.jsx";
import CartItem from "../components/commons/shoppingCard/CardItem.jsx";
import CartSummary from "../components/commons/shoppingCard/CardSumary.jsx";
import {
  fetchShoppingCartAPI,
} from "../components/features/customer/customerAPI.js";
import { updateCartQuantity, removeCartItem } from "../components/features/customer/customerThunk.js";

const ShoppingCartPage = () => {
  const [cart, setCart] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const dispatch = useDispatch();
  const token = localStorage.getItem("authToken");

   useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await fetchShoppingCartAPI(token);
        console.log("Cart API returned:", data);
        
        // Ensure cart is always an array
        if (Array.isArray(data)) {
          setCart(data);
          // Update Redux state with cart data
          dispatch({ type: 'customer/setShoppingCart', payload: data });
        } else if (data?.items && Array.isArray(data.items)) {
          // handle case where API wraps result in { items: [...] }
          setCart(data.items);
          dispatch({ type: 'customer/setShoppingCart', payload: data.items });
        } else {
          setCart([]); // fallback to empty array
          dispatch({ type: 'customer/setShoppingCart', payload: [] });
        }
      } catch (error) {
        console.error("Failed to load cart:", error);
        setCart([]); // prevent crashing
        dispatch({ type: 'customer/setShoppingCart', payload: [] });
      }
    };
    loadCart();
  }, [token, dispatch]);


  // Calculate totals for selected items
  const selectedCartItems = cart.filter((item) =>
    selectedItems.includes(`${item.productId}-${item.selectedColor || "default"}`)
  );
  const total = selectedCartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const saved = 0;

  const handleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(
        cart.map(
          (item) => `${item.productId}-${item.selectedColor || "default"}`
        )
      );
    }
  };

  const handleSelectItem = (productId, color = null) => {
    const key = `${productId}-${color || "default"}`;
    setSelectedItems((prev) =>
      prev.includes(key)
        ? prev.filter((id) => id !== key)
        : [...prev, key]
    );
  };

  // Update quantity using Redux thunk
  const handleQuantityChange = async (productId, quantity, color = null) => {
    try {
      const result = await dispatch(updateCartQuantity({ productId, quantity, color }));
      
      if (updateCartQuantity.fulfilled.match(result)) {
        // Update local cart state on success
        setCart((prevCart) =>
          prevCart.map((item) =>
            item.productId === productId &&
            (color ? item.selectedColor === color : true)
              ? { ...item, quantity }
              : item
          )
        );
      }
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  // Delete a single item using Redux thunk
  const handleDeleteItem = async (productId, color = null) => {
    try {
      const result = await dispatch(removeCartItem({ productId, color }));
      
      if (removeCartItem.fulfilled.match(result)) {
        // Update local cart state on success
        setCart((prevCart) =>
          prevCart.filter(
            (item) =>
              !(
                item.productId === productId &&
                (color ? item.selectedColor === color : true)
              )
          )
        );
      }
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  // Bulk delete selected items
  const handleBulkDelete = async () => {
    for (const key of selectedItems) {
      const [idPart, ...colorParts] = key.split("-");
      const productId = Number(idPart);
      const colorJoined = colorParts.join("-");
      const color =
        colorJoined && colorJoined !== "default" ? colorJoined : null;
      await handleDeleteItem(productId, color);
    }
    setSelectedItems([]);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <CartControls
            cartCount={cart.length}
            onSelectAll={handleSelectAll}
            isAllSelected={selectedItems.length === cart.length && cart.length > 0}
            onBulkDelete={handleBulkDelete}
          />
          {cart.length > 0 ? (
            <div className="space-y-4">
              {cart.map((item) => (
                <CartItem
                  key={`${item.productId}-${item.selectedColor || "default"}`}
                  item={item}
                  isSelected={selectedItems.includes(
                    `${item.productId}-${item.selectedColor || "default"}`
                  )}
                  onSelect={() =>
                    handleSelectItem(item.productId, item.selectedColor || null)
                  }
                  onQuantityChange={(quantity) =>
                    handleQuantityChange(item.productId, quantity, item.selectedColor || null)
                  }
                  onDelete={() =>
                    handleDeleteItem(item.productId, item.selectedColor || null)
                  }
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
    </div>
  );
};

export default ShoppingCartPage;