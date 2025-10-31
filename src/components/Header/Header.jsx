import React, { useContext } from 'react';
import { CategoryContext } from "../../App.jsx";

const Header = () => {
    const [category, setCategory] = useContext(CategoryContext);

    return (
        <div>
            <h1>This is Header: {category}</h1>
            <button style={{background:'black', color: 'white', margin: '5px'}} onClick={()=>setCategory('Laptop')}>Laptop</button>
            <button style={{background:'black', color: 'white', margin: '5px'}} onClick={()=>setCategory('Mobile')}>Mobile</button>
            <button style={{background:'black', color: 'white', margin: '5px'}} onClick={()=>setCategory('Camera')}>Camera</button>
        </div>
    );
};

export default Header;
