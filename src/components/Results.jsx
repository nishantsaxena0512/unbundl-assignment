import { useEffect, useState } from "react";
import "../css/results.css";

function Results() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://dummyjson.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="loading-state">
          Loading products...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid">
        <div className="error-state">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12 result_heading">
          <h2>Results You’ll Love</h2>
        </div>
      </div>

      <div
        className="slider-container"
        onWheel={(e) => {
          e.currentTarget.scrollLeft += e.deltaY;
        }}
      >
        {products.map((product) => (
          <div className="slider-item" key={product.id}>
            <div className="card">
              <div className="card_img_area">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                {product.images?.[1] && (
                  <img
                    src={product.images[1]}
                    alt={product.title}
                  />
                )}
              </div>

              <div className="card-body">
                <h5>{product.title}</h5>

                <ul className="result-list">
                  <li>
                    <span>Brand</span>
                    <span>{product.brand || "N/A"}</span>
                  </li>

                  <li>
                    <span>Price</span>
                    <span>${product.price}</span>
                  </li>

                  <li>
                    <span>Rating</span>
                    <span>{product.rating}</span>
                  </li>

                  <li>
                    <span>Stock</span>
                    <span>{product.stock}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;