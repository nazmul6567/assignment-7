import React, { use, useEffect } from 'react';
import Container from './Container';
import Cart from './Cart';

const CartsContainer = ({
  selectedCart,
  setSelectedCart,
  jsonPromise,
  carts,
  setCarts,
}) => {
  const fetchedCarts = use(jsonPromise);
  useEffect(() => {
    if (carts.length === 0) {
      setCarts(fetchedCarts);
    }
  }, [fetchedCarts, carts.length, setCarts]);

  return (
    <Container>
      <h2 className="font-semibold text-3xl">Customer Tickets</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-4">
        {carts.map((cart, ind) => (
          <Cart 
            selectedCart={selectedCart} 
            setSelectedCart={setSelectedCart} 
            key={ind} 
            cart={cart}
          />
        ))}
      </div>
    </Container>
  );
};

export default CartsContainer;
