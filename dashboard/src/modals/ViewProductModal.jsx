import React from "react";
import { useDispatch } from "react-redux";
import { toggleViewProductModal } from "../store/slices/extraSlice";

const ViewProductModal = ({ product }) => {
  const dispatch = useDispatch();
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center p-4">
        <div className="bg-white rounded-xl w-full max-w-3xl p-6 overflow-y-auto max-h-[90vh] relative">
          <button
            onClick={() => dispatch(toggleViewProductModal())}
            className="absolute top-4 right-4 text-gray-600 hover:text-red-500 text-xl"
          >
            &times;
          </button>
          <h2 className="text-2xl font-bold mb-4">{product.name}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Images */}
            <div className="grid grid-cols-2 gap-3">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img?.url}
                  alt={`Product ${idx}`}
                  className="w-full h-full object-cover"
                />
              ))}
            </div>
            {/* Info */}
            <div>
              <p>
                <strong>ID:</strong> {product.id}
              </p>
              <p>
                <strong>Description:</strong> {product.description}
              </p>
              <p>
                <strong>Category:</strong> {product.category}
              </p>
              <p>
                <strong>Price:</strong> Rs{" "}
                {product.price.toLocaleString()}
              </p>
              <p>
                <strong>Ratings:</strong> ⭐ {product.ratings}
              </p>
              <p>
                <strong>Stock:</strong>{" "}
                {product.stock > 0
                  ? `In Stock (${product.stock})`
                  : "Out of Stock"}
              </p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(product.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewProductModal;

