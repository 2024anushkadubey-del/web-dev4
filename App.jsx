import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data); // debug
        setProducts(data.products || []);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h1>Product List 🛒</h1>

      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        products.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <img src={item.thumbnail} width="200" />
            <p>Price: ${item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;