import React, { useContext, useEffect, useState } from 'react';
import CategoryDetail from '../CategoryDetail/CategoryDetail';
import { CategoryContext } from "../../App.jsx";

const allProducts = [
        {
            name: "Lenovo",
            category: 'laptop'
        },
        {
            name: "Asus",
            category: 'laptop'
        },
        {
            name: "Dell",
            category: 'laptop'
        },
        {
            name: "Samsung",
            category: 'mobile'
        },
        {
            name: "Nokia",
            category: 'mobile'
        },
        {
            name: "Apple",
            category: 'mobile'
        },
        {
            name: "Canon",
            category: 'camera'
        },
        {
            name: "Nikkon",
            category: 'camera'
        },
        {
            name: "Sony",
            category: 'camera'
        },
    ]

const Categories = () => {
    const [category] = useContext(CategoryContext);
    const [products, setProducts] = useState([]);

    useEffect(()=>{
        const matchedProduct = allProducts.filter(pd => pd.category.toLowerCase() === category.toLowerCase());
        setProducts(matchedProduct);
    }, [category]);

    return (
        <div>
            <h2>Select your category: {category}</h2>
            {
                products.map(pd => <CategoryDetail key={Math.random()} product={pd}></CategoryDetail>)
            }
        </div>
    );
};

export default Categories;
