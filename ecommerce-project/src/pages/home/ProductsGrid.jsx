import { Product } from "./Product";

export function ProductsGrid( {products, loadCartData} ){

    return (
        <div className="products-grid">
            {products.map((product) => {
                //State cannot be inside a callback loop so we have to send it to a new component
                return (
                    <Product key={product.id} product={product} loadCartData={loadCartData}/>
                )
            })}
        </div>
    );
}