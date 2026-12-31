// import { useEffect, useState } from "react";
// import {
//   PDFViewer,
//   Document,
//   Page,
//   View,
//   Text,
// } from "@react-pdf/renderer";

// function PdfViewer() {
//   const [products, setProducts] = useState([]);
//   const [productDetails, setProductDetails] = useState(null);

//   async function fetchListOfProducts() {
//     const apiResponse = await fetch(
//       "https://dummyjson.com/products?limit=10&skip=0",
//     );
//     const result = await apiResponse.json();

//     if (result && result.products && result.products.length) {
//       setProducts(result.products);
//     }
//   }

//   useEffect(() => {
//     fetchListOfProducts();
//   }, []);

//   async function handleFetchProductDetails(getId) {
//     const apiResponse = await fetch(`https://dummyjson.com/products/${getId}`);
//     const result = await apiResponse.json();

//     if (result) setProductDetails(result);
//   }

//   console.log(productDetails);

//   return (
//     <div>
//       <h1>PDF Viewer</h1>
//       <ul>
//         {products && products.length > 0
//           ? products.map((productItem) => (
//               <li
//                 onClick={() => handleFetchProductDetails(productItem.id)}
//                 key={productItem.id}
//                 style={{ cursor: "pointer", marginBottom: "10px" }}
//               >
//                 {productItem.title}
//               </li>
//             ))
//           : null}
//       </ul>
//       <div className="pdf-viewer-page">
//         <PDFViewer style={{ width: "100%", height: "500px",  border: "1px solid black", }}>
//           <Document>
//             <Page>
//               <View>
//                 <Text>{productDetails.title}</Text>
//                 <Text>{productDetails.description}</Text>
//               </View>
//             </Page>
//           </Document>
//         </PDFViewer>
//       </div>
//     </div>
//   );
// }

// export default PdfViewer;

// import { useEffect, useState } from "react";
// import {
//   PDFViewer,
//   Document,
//   Page,
//   View,
//   Text,
//   StyleSheet,
//   PDFDownloadLink,
// } from "@react-pdf/renderer";
// import './pdf.css';

// const styles = StyleSheet.create({
//   page: {
//     padding: 30,
//   },
//   title: {
//     fontSize: 20,
//     marginBottom: 15,
//   },
//   description: {
//     fontSize: 12,
//   },
// });
// function PDFViewerComponent({ productDetails }) {
//   return (
//     <Document>
//       <Page size="A4" style={styles.page}>
//         <View>
//           <Text style={styles.title}>{productDetails.title}</Text>

//           <Text style={styles.description}>{productDetails.description}</Text>

//           <Text style={styles.category}>{productDetails.category}</Text>
//         </View>
//       </Page>
//     </Document>
//   );
// }

// function PdfViewer() {
//   const [products, setProducts] = useState([]);
//   const [productDetails, setProductDetails] = useState(null);

//   async function fetchListOfProducts() {
//     try {
//       const response = await fetch(
//         "https://dummyjson.com/products?limit=10&skip=0",
//       );

//       const result = await response.json();
//       setProducts(result.products || []);
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     fetchListOfProducts();
//   }, []);

//   async function handleFetchProductDetails(id) {
//     try {
//       const response = await fetch(`https://dummyjson.com/products/${id}`);

//       const result = await response.json();
//       setProductDetails(result);
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   return (
//     <div className="pdf-viewer-container">
//       <h1>PDF Viewer</h1>

//       <ul>
//         {products.map((product) => (
//           <li
//             key={product.id}
//             onClick={() => handleFetchProductDetails(product.id)}
//             style={{ cursor: "pointer", marginBottom: "10px" }}
//           >
//             {product.title}
//           </li>
//         ))}
//       </ul>

//       <div className="pdf-viewer-page">
//         {productDetails ? (
//           <PDFViewer
//             style={{
//               width: "100%",
//               height: "500px",
//               border: "1px solid black",
//             }}
//           >
//             <PDFViewerComponent productDetails={productDetails} />
//           </PDFViewer>
//         ) : (
//           <p>Please select a product to view its PDF.</p>
//         )}
//       </div>
//       <PDFDownloadLink
//         fileName="Product-Details.pdf"
//         document={<PDFViewerComponent productDetails={productDetails} />}
//       >
//         <button>Download PDF</button>
//       </PDFDownloadLink>
//     </div>
//   );
// }

// export default PdfViewer;



import { useEffect, useState } from "react";

import {
  PDFViewer,
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";

import "./pdf.css";

const styles = StyleSheet.create({
  page: {
    padding: 30,
  },
  title: {
    fontSize: 20,
    marginBottom: 15,
  },
  description: {
    fontSize: 12,
  },
  category: {
    fontSize: 14,
    marginTop: 10,
  },
});

function PDFViewerComponent({ productDetails }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View>
          <Text style={styles.title}>
            {productDetails.title}
          </Text>

          <Text style={styles.description}>
            {productDetails.description}
          </Text>

          <Text style={styles.category}>
            {productDetails.category}
          </Text>
        </View>
      </Page>
    </Document>
  );
}

function PdfViewer() {
  const [products, setProducts] = useState([]);
  const [productDetails, setProductDetails] = useState(null);

  async function fetchListOfProducts() {
    try {
      const response = await fetch(
        "https://dummyjson.com/products?limit=10&skip=0"
      );

      const result = await response.json();

      setProducts(result.products || []);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchListOfProducts();
  }, []);

  async function handleFetchProductDetails(id) {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      const result = await response.json();

      setProductDetails(result);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="pdf-viewer-container">
      <h1>PDF Viewer</h1>

      <ul>
        {products.map((product) => (
          <li
            key={product.id}
            onClick={() => handleFetchProductDetails(product.id)}
            style={{
              cursor: "pointer",
              marginBottom: "10px",
            }}
          >
            {product.title}
          </li>
        ))}
      </ul>

      {productDetails ? (
        <>
          <div className="pdf-viewer-page">
            <PDFViewer
              style={{
                width: "100%",
                height: "500px",
                border: "1px solid black",
              }}
            >
              <PDFViewerComponent
                productDetails={productDetails}
              />
            </PDFViewer>
          </div>

          <PDFDownloadLink
            fileName="Product-Details.pdf"
            document={
              <PDFViewerComponent
                productDetails={productDetails}
              />
            }
          >
            {({ loading }) =>
              loading ? "Generating PDF..." : "Download PDF"
            }
          </PDFDownloadLink>
        </>
      ) : (
        <p>Please select a product to view or download its PDF.</p>
      )}
    </div>
  );
}

export default PdfViewer;
