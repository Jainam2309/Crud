import "./ProductInventory.css";

import ProductHeader from "./ProductHeader";
import ProductPage from "./ProductPage";
import Counter from "./Counter";


export default function ProductInventory() {
    
    return(
        <div>
            <ProductHeader/>

            <section className="product-section">
                <div className="section-header">
                    <h2>Product Inventory</h2>
                    <p>View and manage your products</p>

                   

                    <ProductPage />

                    <Counter/>
                   
                </div>
            </section>
        </div>
        
    )
} ;