import React, { useState, useEffect } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import CreateProductModal from "../modals/CreateProductModal";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import UpdateProductModal from "../modals/UpdateProductModal";
import ViewProductModal from "../modals/ViewProductModal";
import { toggleCreateProductModal, toggleViewProductModal, toggleUpdateProductModal } from "../store/slices/extraSlice";
import {
  deleteProduct,
  fetchAllProducts,
} from "../store/slices/productsSlice";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [maxPage, setMaxPage] = useState(1);
  const [page, setPage] = useState(1);

  const dispatch = useDispatch();

  const {
    isViewProductModalOpened,
    isCreateProductModalOpened,
    isUpdateProductModalOpened,
  } = useSelector((state) => state.extra);

  const {
    loading,
    products,
    totalProducts,
    fetchingProducts,
  } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchAllProducts(page));
  }, [dispatch, page]);

  useEffect(() => {
    if (totalProducts !== undefined) {
      setMaxPage(Math.ceil(totalProducts / 10) || 1);
    }
  }, [totalProducts]);

  useEffect(() => {
    if (page > maxPage) {
      setPage(maxPage);
    }
  }, [page, maxPage]);

  return (
    <>
      <main className="p-[10px] pl-[10px] md:pl-[17rem] w-full">
        <div className="flex-1 md:p-6">
          <Header />

          <h1 className="text-2xl font-bold">All Products</h1>

          <p className="text-sm text-gray-600 mb-6">
            Manage all products of your website.
          </p>
        </div>

        <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
          <div
            className={`overflow-x-auto rounded-lg ${fetchingProducts
                ? "p-10 shadow-none"
                : products?.length > 0
                  ? "shadow-lg"
                  : ""
              }`}
          >
            {fetchingProducts ? (
              <div className="flex justify-center items-center py-20">
                <LoaderCircle className="w-12 h-12 animate-spin text-blue-600" />
              </div>
            ) : products?.length > 0 ? (
              <table className="min-w-full bg-white border border-gray-200">
                <thead className="bg-blue-100 text-gray-700">
                  <tr>
                    <th className="py-3 px-4 text-left">Image</th>
                    <th className="py-3 px-4 text-left">Title</th>
                    <th className="py-3 px-4 text-left">Category</th>
                    <th className="py-3 px-4 text-left">Price</th>
                    <th className="py-3 px-4 text-left">Stock</th>
                    <th className="py-3 px-4 text-left">Ratings</th>
                    <th className="py-3 px-4 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="border-t hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        setSelectedProduct(product);
                        dispatch(toggleViewProductModal());
                      }}
                    >
                      <td className="py-3 px-4">
                        <img
                          src={product?.images?.[0]?.url}
                          alt={product.name}
                          className="w-10 h-10 rounded-md object-cover"
                        />
                      </td>

                      <td className="px-3 py-4">{product.name}</td>

                      <td className="px-3 py-4">{product.category}</td>

                      <td className="px-3 py-4">₹ {product.price}</td>

                      <td className="px-3 py-4">{product.stock}</td>

                      <td className="px-3 py-4 text-yellow-500">
                        {product.ratings}
                      </td>

                      <td className="px-4 py-3 flex gap-2">
                        <button
                          className="text-white rounded-md cursor-pointer px-3 py-2 font-semibold bg-blue-600 hover:bg-blue-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                            dispatch(toggleUpdateProductModal());
                          }}
                        >
                          Update
                        </button>

                        <button
                          className="text-white rounded-md cursor-pointer px-3 py-2 font-semibold bg-red-600 hover:bg-red-700 flex items-center gap-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                            dispatch(deleteProduct(product.id, page));
                          }}
                        >
                          {selectedProduct?.id === product.id && loading ? (
                            <>
                              <LoaderCircle className="w-5 h-5 animate-spin" />
                              Deleting...
                            </>
                          ) : (
                            "Delete"
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <h3 className="text-2xl p-6 font-bold text-center">
                No Products Found.
              </h3>
            )}
          </div>

          {!fetchingProducts && products?.length > 0 && (
            <div className="flex justify-center items-center mt-6 gap-4">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded disabled:opacity-50"
              >
                Previous
              </button>

              <span className="px-4 py-2 font-medium">
                Page {page} of {maxPage}
              </span>

              <button
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page === maxPage}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => dispatch(toggleCreateProductModal())}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg z-50"
        >
          <Plus size={22} />
        </button>

        {isCreateProductModalOpened && <CreateProductModal />}

        {isUpdateProductModalOpened && (
          <UpdateProductModal product={selectedProduct} />
        )}

        {isViewProductModalOpened && (
          <ViewProductModal product={selectedProduct} />
        )}
      </main>
    </>
  );
};

export default Products;