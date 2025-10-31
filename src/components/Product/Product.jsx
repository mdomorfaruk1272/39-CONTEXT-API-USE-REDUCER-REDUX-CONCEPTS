import './Product.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router';

const Product = ({ product, handleAddProduct, showAddToCart }) => {
    // const {product, handleAddProduct} = props;
    const { img, name, seller, price, stock, key } = product;
    return (
        <div className='product'>
            <div>
                <img src={img} alt="" />
            </div>
            <div>
                <h4 className='product-name'><Link to={'/product/'+key}>{name}</Link></h4>
                <br />
                <p><small>By: {seller}</small></p>
                <p>${price}</p>
                <p><small>Only {stock} left in stock - Order soon</small></p>
               { showAddToCart === true && <button
                className='main-button'
                onClick={() => handleAddProduct(product)}
                ><FontAwesomeIcon icon={faShoppingCart}></FontAwesomeIcon>  add to cart</button>}
            </div>
        </div>
    );
};

export default Product;
