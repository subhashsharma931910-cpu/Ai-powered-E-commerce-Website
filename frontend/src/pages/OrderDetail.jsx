import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Package,
  Truck,
  CheckCircle,
  XCircle,
  ArrowLeft,
  MapPin,
  Phone,
  User,
  Loader,
} from "lucide-react";
import { fetchOrderById } from "../store/slices/orderSlice";

const statusConfig = {
  Processing: { icon: Package, color: "text-yellow-500", bg: "bg-yellow-500/20 text-yellow-400" },
  Shipped:    { icon: Truck,   color: "text-blue-500",   bg: "bg-blue-500/20 text-blue-400"   },
  Delivered:  { icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/20 text-green-400" },
  Cancelled:  { icon: XCircle, color: "text-red-500",    bg: "bg-red-500/20 text-red-400"     },
};

const OrderDetail = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentOrder, fetchingOrder } = useSelector((state) => state.order);
  const { authUser } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!authUser) return navigate("/products");
    dispatch(fetchOrderById(orderId));
  }, [orderId, authUser]);

  if (fetchingOrder) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  if (!currentOrder) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Order Not Found</h1>
          <Link to="/orders" className="text-primary hover:underline">Back to Orders</Link>
        </div>
      </div>
    );
  }

  const status = currentOrder.order_status;
  const StatusIcon = statusConfig[status]?.icon ?? Package;
  const statusBg = statusConfig[status]?.bg ?? "bg-yellow-500/20 text-yellow-400";
  const statusIconColor = statusConfig[status]?.color ?? "text-yellow-500";
  const shipping = currentOrder.shipping_info;

  const steps = ["Processing", "Shipped", "Delivered"];
  const currentStep = steps.indexOf(status);

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">

        {/* Back */}
        <button
          onClick={() => navigate("/orders")}
          className="flex items-center space-x-2 text-muted-foreground hover:text-foreground mb-6 animate-smooth"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Orders</span>
        </button>

        {/* Header */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">Order Details</h1>
              <p className="text-sm text-muted-foreground break-all">Order ID: #{currentOrder.id}</p>
              <p className="text-sm text-muted-foreground">
                Placed on {new Date(currentOrder.created_at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <StatusIcon className={`w-6 h-6 ${statusIconColor}`} />
              <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${statusBg}`}>
                {status}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Tracker (only for non-cancelled) */}
        {status !== "Cancelled" && (
          <div className="glass-card p-6 mb-6">
            <h2 className="font-semibold text-foreground mb-4">Order Progress</h2>
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-4 h-0.5 bg-secondary z-0" />
              <div
                className="absolute left-0 top-4 h-0.5 bg-primary z-0 transition-all"
                style={{ width: currentStep <= 0 ? "0%" : currentStep === 1 ? "50%" : "100%" }}
              />
              {steps.map((step, i) => {
                const done = i <= currentStep;
                const StepIcon = statusConfig[step]?.icon ?? Package;
                return (
                  <div key={step} className="flex flex-col items-center z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${done ? "gradient-primary" : "bg-secondary"}`}>
                      <StepIcon className={`w-4 h-4 ${done ? "text-primary-foreground" : "text-muted-foreground"}`} />
                    </div>
                    <span className={`text-xs mt-2 font-medium ${done ? "text-primary" : "text-muted-foreground"}`}>{step}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Shipping Info */}
          <div className="glass-card p-6 md:col-span-2">
            <h2 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Shipping Information</span>
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-medium">{shipping?.full_name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">{shipping?.phone}</span>
              </div>
              <p className="text-muted-foreground pl-6">
                {shipping?.address}, {shipping?.city}, {shipping?.state} - {shipping?.pincode}
              </p>
              <p className="text-muted-foreground pl-6">{shipping?.country}</p>
            </div>
          </div>

          {/* Price Summary */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-foreground mb-4">Price Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (18%)</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{currentOrder.shipping_price === 0 ? "Free" : `₹${currentOrder.shipping_price}`}</span>
              </div>
              <div className="border-t border-[hsla(var(--glass-border))] pt-2 flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span className="text-primary">₹{currentOrder.total_price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="glass-card p-6">
          <h2 className="font-semibold text-foreground mb-4">
            Items Ordered ({currentOrder.order_items?.length})
          </h2>
          <div className="space-y-4">
            {currentOrder.order_items?.map((item) => (
              <div key={item.order_item_id} className="flex items-center space-x-4 p-4 bg-secondary/50 rounded-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  <p className="text-sm text-muted-foreground">₹{item.price} each</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-semibold text-foreground">₹{item.price * item.quantity}</p>
                  <Link
                    to={`/product/${item.product_id}`}
                    className="text-xs text-primary hover:underline"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderDetail;
