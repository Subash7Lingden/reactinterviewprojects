import { useEffect, useState } from "react";
import "./filter.css";

function FilterProducts() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [currentSelectedCategory, setCurrentSelectedCategory] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);

  async function fetchProducts() {
    try {
      setLoading(true);
      const apiResponse = await fetch("https://dummyjson.com/products", {
        method: "GET",
      });

      const result = await apiResponse.json();

      if (result && result.products && result.products.length > 0) {
        setLoading(false);
        setProducts(result.products);
        setFilteredItems(result.products);
      }
    } catch (e) {
      setLoading(false);
      console.log(e);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const cpyProducts = [...products];
    setFilteredItems(
      currentSelectedCategory !== ""
        ? cpyProducts.filter(
            (productItem) =>
              productItem.category.toLowerCase() ===
              currentSelectedCategory.toLowerCase()
          )
        : cpyProducts
    );
  }, [currentSelectedCategory]);

  const uniqueCategories =
    products && products.length > 0
      ? [...new Set(products.map((productItem) => productItem.category))]
      : [];

  if (loading) {
    return <h3>Fetching the products ! Please wait</h3>;
  }

  return (
    <div className="filter-products-container">
      <h1>Filter Products By Category</h1>
      <div className="filter-categories-container">
        {uniqueCategories.map((uniqueCategoryItem) => (
          <button
          key={uniqueCategoryItem}
            onClick={() =>
              setCurrentSelectedCategory(
                currentSelectedCategory !== "" &&
                  currentSelectedCategory === uniqueCategoryItem
                  ? ""
                  : uniqueCategoryItem
              )
            }
            className={`${currentSelectedCategory === uniqueCategoryItem ? 'active' : ''}`}
          >
            {uniqueCategoryItem}
          </button>
        ))}
      </div>
      <ul className="list-of-products">
        {filteredItems && filteredItems.length > 0
          ? filteredItems.map((productItem) => (
              <li key={productItem.id}>
                <p>{productItem.title}</p>
                <button>{productItem.category}</button>
              </li>
            ))
          : null}
      </ul>
    </div>
  );
}

export default FilterProducts;


// import { useEffect, useState } from "react";
// import "./filter.css";

// function FilterProducts() {
//   const [loading, setLoading] = useState(false);
//   const [products, setProducts] = useState([]);
//   const [currentSelectedCategory, setCurrentSelectedCategory] =
//     useState("");
//   const [filteredItems, setFilteredItems] = useState([]);

//   async function fetchProducts() {
//     try {
//       setLoading(true);

//       const apiResponse = await fetch(
//         "https://dummyjson.com/products"
//       );

//       const result = await apiResponse.json();

//       if (result && result.products) {
//         setProducts(result.products);
//         setFilteredItems(result.products)
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     const cpyProducts = [...products];

//     setFilteredItems(
//       currentSelectedCategory !== ""
//         ? cpyProducts.filter(
//             (productItem) =>
//               productItem.category.toLowerCase() ===
//               currentSelectedCategory.toLowerCase()
//           )
//         : cpyProducts
//     );
//   }, [currentSelectedCategory, products]);

//   const uniqueCategories = [
//     ...new Set(products.map((item) => item.category)),
//   ];

//   if (loading) {
//     return <h3>Fetching products, please wait...</h3>;
//   }

//   return (
//     <div className="filter-products-container">
//       <h1>Filter Products By Category</h1>

//       {/* Category buttons */}
//       <div className="filter-category-container">
//         <button
//           onClick={() => setCurrentSelectedCategory("")}
//         >
//           All
//         </button>

//         {uniqueCategories.map((category) => (
//           <button
//             key={category}
//             onClick={() => setCurrentSelectedCategory(category)}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {/* Products list */}
//       <ul className="list-of-products">
//         {filteredItems.map((productItem) => (
//           <li key={productItem.id}>
//             <p>{productItem.title}</p>
//             <button>{productItem.category}</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default FilterProducts;
