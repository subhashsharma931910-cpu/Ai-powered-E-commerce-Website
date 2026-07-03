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
  Clock,
  Loader,
  ShoppingBag,
} from "lucide-react";
import { fetchOrderById } from "../store/slices/orderSlice";

const steps = [
  {
    key: "Processing",
    icon: Package,
    label: "Order Placed",
    desc: "Your order has been received and is being prepared.",
  },
  {
    key: "Shipped",
    icon: Truck,
    label: "Shipped",
    desc: "Your order is on its way to the delivery address.",
  },
  {
    key: "Delivered",
    icon: CheckCircle,
    label: "Delivered",
    desc: "Your order has been delivered successfully.",
  },
];

const statusColors = {
  Processing: "text-yellow-400 bg-yellow-500/20",
  Shipped:    "text-blue-400 bg-blue-500/20",
  Delivered:  "text-green-400 bg-green-500/20",
  Cancelled:  "text-red-400 bg-red-500/20",
};

const TrackOrder = () => {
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
  const isCancelled = status === "Cancelled";
  const currentStepIndex = steps.findIndex((s) => s.key === status);
  const progressPercent = isCancelled ? 0 : (currentStepIndex / (steps.length - 1)) * 100;
  const placedDate = new Date(currentOrder.created_at);
  const shipping = currentOrder.shipping_info;

  const getStepDate = (stepKey) => {
    if (stepKey === "Processing") return placedDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    if (stepKey === "Shipped" && (status === "Shipped" || status === "Delivered")) {
      const d = new Date(placedDate); d.setDate(d.getDate() + 1);
      return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    }
    if (stepKey === "Delivered" && status === "Delivered") {
      return new Date(currentOrder.paid_at || placedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    }
    return null;
  };

  const estimatedDelivery = (() => {
    if (isCancelled) return null;
    if (status === "Delivered") return null;
    const d = new Date(placedDate);
    d.setDate(d.getDate() + (status === "Shipped" ? 2 : 5));
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  })();

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8 max-w-3xl">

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">Track Order</h1>
              <p className="text-sm text-muted-foreground break-all">#{currentOrder.id}</p>
              <p className="text-sm text-muted-foreground">
                Placed on {placedDate.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${statusColors[status]}`}>
                {status}
              </span>
              <Link
                to={`/orders/${orderId}`}
                className="px-4 py-1.5 glass-card hover:glow-on-hover animate-smooth text-sm"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>

        {/* Estimated Delivery */}
        {estimatedDelivery && (
          <div className="glass-card p-4 mb-6 flex items-center space-x-3">
            <Clock className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">Estimated Delivery</p>
              <p className="font-semibold text-foreground">{estimatedDelivery}</p>
            </div>
          </div>
        )}

        {/* Cancelled Banner */}
        {isCancelled && (
          <div className="glass-card p-4 mb-6 flex items-center space-x-3 border border-red-500/30">
            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 font-medium">This order has been cancelled.</p>
          </div>
        )}

        {/* Timeline */}
        {!isCancelled && (
          <div className="glass-card p-6 mb-6">
            <h2 className="font-semibold text-foreground mb-6">Shipment Progress</h2>

            {/* Progress Bar */}
            <div className="relative mb-8">
              <div className="h-2 bg-secondary rounded-full" />
              <div
                className="absolute top-0 left-0 h-2 gradient-primary rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Steps */}
            <div className="space-y-0">
              {steps.map((step, i) => {
                const done = i <= currentStepIndex;
                const active = i === currentStepIndex;
                const StepIcon = step.icon;
                const stepDate = getStepDate(step.key);

                return (
                  <div key={step.key} className="flex gap-4">
                    {/* Icon + connector */}
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        done ? "gradient-primary" : "bg-secondary"
                      } ${active ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}>
                        <StepIcon className={`w-5 h-5 ${done ? "text-primary-foreground" : "text-muted-foreground"}`} />
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`w-0.5 h-12 mt-1 ${done && i < currentStepIndex ? "bg-primary" : "bg-secondary"}`} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-8 flex-1">
                      <div className="flex items-center justify-between">
                        <p className={`font-semibold ${done ? "text-foreground" : "text-muted-foreground"}`}>
                          {step.label}
                        </p>
                        {stepDate && (
                          <span className="text-xs text-muted-foreground">{stepDate}</span>
                        )}
                      </div>
                      <p className={`text-sm mt-0.5 ${done ? "text-muted-foreground" : "text-muted-foreground/50"}`}>
                        {step.desc}
                      </p>
                      {active && (
                        <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                          Current Status
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Delivery Address */}
        <div className="glass-card p-6 mb-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Delivery Address</span>
          </h2>
          <p className="text-foreground font-medium">{shipping?.full_name}</p>
          <p className="text-muted-foreground text-sm mt-1">
            {shipping?.address}, {shipping?.city}, {shipping?.state} - {shipping?.pincode}
          </p>
          <p className="text-muted-foreground text-sm">{shipping?.country}</p>
          <p className="text-muted-foreground text-sm mt-1">{shipping?.phone}</p>
        </div>

        {/* Items Summary */}
        <div className="glass-card p-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
            <ShoppingBag className="w-4 h-4 text-primary" />
            <span>Items in this Order</span>
          </h2>
          <div className="space-y-3">
            {currentOrder.order_items?.map((item) => (
              <div key={item.order_item_id} className="flex items-center space-x-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ₹{item.price}</p>
                </div>
                <p className="text-sm font-semibold text-foreground flex-shrink-0">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-[hsla(var(--glass-border))] mt-4 pt-4 flex justify-between font-bold">
            <span className="text-foreground">Total</span>
            <span className="text-primary">₹{currentOrder.total_price}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrackOrder;
