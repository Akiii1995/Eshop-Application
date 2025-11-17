import "./SubTotal.css";
import { useStateValue } from "./StateProvider";
import { getBasketTotal } from "./reducer";

function SubTotal() {
  const [{ basket }] = useStateValue();

  const formatCurrency = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <div className="subtotal">
      <p>
        Subtotal ({basket.length} items):{" "}
        <strong>{formatCurrency(getBasketTotal(basket))}</strong>
      </p>

      <label className="subtotal__gift">
        <input type="checkbox" />
        This order contains a gift
      </label>

      <button>Proceed to Checkout</button>
    </div>
  );
}

export default SubTotal;
