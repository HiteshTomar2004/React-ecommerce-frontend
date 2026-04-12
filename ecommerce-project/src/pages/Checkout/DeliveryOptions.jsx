import { formatMoney } from "../../utils/money";
import axios from "axios";
import dayjs from "dayjs";

export function DeliveryOptions({deliveryOptions, cartItem, loadCartData}) {
    return (
        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {

                let shippingPrice = 'FREE Shipping';
                if (deliveryOption.priceCents > 0) {
                    shippingPrice = `${formatMoney(deliveryOption.priceCents)} - Shipping`
                }

                const updateDeliveryOption = async () => {
                    await axios.put(`/api/cart-items/${cartItem.productId}`,{
                        deliveryOptionId: deliveryOption.id
                    });
                    await loadCartData();
                }

                return (
                    <div key={deliveryOption.id}
                        className="delivery-option"
                        onClick={updateDeliveryOption}
                        >
                        <input type="radio"
                            checked={deliveryOption.id === cartItem.deliveryOptionId}
                            onChange={()=>{
                            //empty function given to remove console error for checked input field
                            }}
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                            </div>
                            <div className="delivery-option-price">
                                {shippingPrice}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}