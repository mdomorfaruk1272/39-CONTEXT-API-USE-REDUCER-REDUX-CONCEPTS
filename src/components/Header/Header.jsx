import React, { useContext } from 'react';
import { CategoryContext } from "../../App.jsx";

const Header = () => {
    const [category, setCategory] = useContext(CategoryContext);

    return (
        <div>
            <h1>This is Header: {category}</h1>
            <button style={{background:'black', color: 'white'}} onClick={()=>setCategory(category + 1)}>Increment</button>
        </div>
    );
};

export default Header;
