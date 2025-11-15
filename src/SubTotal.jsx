import CurrencyInput from "react-currency-input-field";
import "./SubTotal.css"

function SubTotal() {
  const value = 0;

  return (
    <div className="subtotal">
      <p>
        Subtotal (0 items):{" "}
        <strong>
          <CurrencyInput
            value={value}
            prefix="$"
            decimalsLimit={2}
            disableGroupSeparators={false}
            readOnly
            className="currency-display"
          />
        </strong>
      </p>

      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>
      <button>Proceed to Checkout</button>
    </div>
  );
}

export default SubTotal;
