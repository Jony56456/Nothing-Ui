import React from "react";
import ProductsDetails from "./ProductsDetails";

const MainDiv = ({ productName, color, specification }) => {
  return (
    <div>
      <ProductsDetails product={productName} Color={color} specification={specification.specification}/>
      <div className=' h-screen w-full bg-[url("https://cdn.sanity.io/images/gtd4w1cq/production/6e7ce8b020e81a6e157c8c0d7ccacc16961f7896-4096x2305.jpg?auto=format")] bg-center bg-no-repeat bg-cover'>
        <h1 className=" text-white "></h1>
      </div>
    </div>
  );
};

export default MainDiv;
