import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../store/slices/popupSlice";
import { removeFromCart, updateQuantity } from "../../store/slices/cartSlice";

const CartSidebar = () => {
  const dispatch = useDispatch();
  const { isCartOpen } = useSelector((state) => state.popup);
  const { cart } = useSelector((state) => state.cart);

  const handleQuantity = (id, quantity) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity }));
    }
  };

  let total = 0;
  if (cart) {
    total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  if (!isCartOpen) return null;

  return <>
    {/* OVERLAY */}
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={() => dispatch(toggleCart())}
    />
    {/* CART SIDEBAR */}
    <div className="fixed right-0 h-full top-0 w-96 z-50 glass-panel animate-slide-in-right overflow-auto">
      <div className="flex items-center justify-between p-6 border-b border-[hsla(var(--glass-border))]">
        <h2 className="text-xl font-semibold text-primary">Shopping Cart</h2>
        <button onClick={() => dispatch(toggleCart())} className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth">
          <X className="w-5 h-5 text-primary" />
        </button>
      </div>

      <div className="p-6">
        {
          cart && cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Your cart is empty..</p>
              <Link to={'/products'} onClick={() => dispatch(toggleCart())} className="inline-block mt-4 px-6 py-2 gradient-primary text-primary-foreground rounded-lg hover:grow-on-hover animate-smooth">Browse products</Link>
            </div>
          ) : (
            <>
              {/* CART ITEMS */}
              <div className="space-y-4 mb-6 ">
                {
                  cart && cart.map(item => {
                    return (
                      <div key={item.product.id} className="flex gap-4 glass-card p-4 rounded-xl animate-smooth">
                        <img src={item.product.images[0].url} alt={item.product.name} className="w-20 h-20 object-contain rounded-lg" />

                        <div className="flex-1">
                          <h3 className="font-medium text-foreground">{item.product.name}</h3>
                          <p className="text-primary font-semibold">₹{item.product.price}</p>

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              disabled={item.quantity === 1}
                              onClick={() => handleQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 rounded-md glass-card hover:glow-on-hover animate-smooth">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button onClick={() => handleQuantity(item.product.id, item.quantity + 1)} className="p-1 rounded-md glass-card hover:glow-on-hover animate-smooth">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <button onClick={() => dispatch(removeFromCart(item.product.id))} className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth self-start mt-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )
                  })
                }
              </div>

              {/* CART TOTAL AND CHECKOUT BUTTON */}
              <div className="pt-4 border-t border-[hsla(var(--glass-border))]">
                <div className="flex justify-between text-lg font-semibold mb-4">
                  <span>Total:</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <Link to={"/cart"} onClick={() => dispatch(toggleCart())} className="w-full block text-center gradient-primary text-primary-foreground rounded-lg hover:grow-on-hover animate-smooth font-semibold">
                  Proceed to Checkout
                </Link>
              </div>
            </>
          )}
      </div>


    </div>
  </>;
};

export default CartSidebar;
