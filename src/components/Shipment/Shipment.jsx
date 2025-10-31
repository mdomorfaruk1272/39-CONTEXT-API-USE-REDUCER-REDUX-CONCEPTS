import React, { useContext } from 'react';
import { CategoryContext } from "../../App.jsx";

const Shipment = () => {
    const [category, setCategory] = useContext(CategoryContext);
    return (
        <div>
            <h1>This is Shipment</h1>
            <button style={{background: 'orange'}} onClick={() => setCategory(category + 1)}>Increment from Category</button>
        </div>
    );
};

export default Shipment;
