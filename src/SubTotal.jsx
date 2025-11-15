import CurrencyInput from "react-currency-input-field";
import "./SubTotal.css"
import { useStateValue } from "./StateProvider";
import { getBasketTotal } from "./reducer";

function SubTotal() {
  const [{basket}] = useStateValue();

  return (
    <div className="subtotal">
      <p>
        Subtotal ({basket.length} items):{" "}
        <strong>
          <CurrencyInput
            value={getBasketTotal(basket)}
            prefix="$"
            decimalsLimit={2}
            disableGroupSeparators={false}
            readOnly
            className="currency-display"
          />
        </strong>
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
