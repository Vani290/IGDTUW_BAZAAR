import React from 'react';
import ProductCard from './ProductCard'; // ✅ same folder hai toh aise likh

function ProductList() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'center',
        marginTop: '50px',
      }}
    >
      
     <ProductCard name="Books" price="500" image={booksImg} />
  <ProductCard name="Electronic Devices" price="25000" image={electronicsImg} />
<ProductCard name="Dresses" price="1200" image={dressesImg} />
<ProductCard name="Lab Coats" price="400" image={labcoatImg} />

    </div>
  );
}

export default ProductList;
