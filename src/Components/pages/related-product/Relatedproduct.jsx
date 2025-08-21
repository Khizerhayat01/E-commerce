import React, { useEffect, useState } from "react";

export default function RelatedProduct({ cartItem }) {
  const [relatedItems, setRelatedItems] = useState([]);

  useEffect(() => {
    if (!cartItem || !cartItem.category) return;

    let ignore = false;

    const fetchRelated = async () => {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/category/${cartItem.category}`
        );
        const data = await response.json();
        console.log("Related products data:", data);

        // filter out the same product
        const filteredData = data.filter((product) => product.id !== cartItem.id);

        // limit to 4
        setRelatedItems(filteredData.slice(0, 4));
      } catch (error) {
        console.error("Error fetching related products:", error);
      }
    };
    
    setTimeout(() => {
        fetchRelated();
    }, 1000);

    return () => {
      ignore = true;
    };

  }, [cartItem]);

  return (
    <div className="flex space-between ">
      
     {relatedItems.length > 0 ? (
      relatedItems.map((product) => (
        <div key={product.id} className="flex space-between" style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            {console.log("Related Product:", product)}
          <img 
            src={product.image} 
            alt={product.title} 
            style={{ width: "100px", height: "100px", objectFit: "contain" }}
          />
          <h3>{product.title}</h3>
          <p>{product.category}</p>
        </div>
      ))
    ) : (
      <p>No related products found.</p>
    )}
    </div>
  );
}
//   if(item?.length > 0) {
//             cartItem[0].categories = cartItem[0].category;
//         }

//         if (item) {
//             const fetchitem = async () => {
//                 const response = await fetch(`https://fakestoreapi.com/products/category/${filteritem(cartItem.category)}`);
//                 const data = await response.json();
//                 const relateditem = data.find(item => item.id === cartItem[0].id);
//                 const relatedTo = data.filter(
//                     item => item.Department === data.Department && item.id !== data.id
//                 );
//                 console.log("Related Items:", relatedTo);
//                 const relatedItems = relateditem.slice(0, 4);
//                 setRelatedItems(relatedItems);
//             };
//             fetchitem();
//         }
