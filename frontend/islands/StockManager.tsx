import { Product, adjustStock } from "../utils/api.ts";
import { useSignal } from "@preact/signals";

interface Props {
  product: Product;
}

export default function StockManager({ product }: Props) {
  const stock = useSignal(product.stock);
  const loading = useSignal(false);
  const errorMsg = useSignal("");

  const updateStock = async (change: number) => {
    loading.value = true;
    errorMsg.value = "";
    const prevStock = stock.value;
    stock.value = Math.max(0, stock.value + change);

    try {
      const updatedProduct = await adjustStock(product.id, change);
      stock.value = updatedProduct.stock;
    } catch (err: any) {
      stock.value = prevStock;
      errorMsg.value = err.message || "Error";
    } finally {
      loading.value = false;
    }
  };

  return (
    <div className="stock-container">
      <div className="stock-controls">
        <button 
          onClick={() => updateStock(-1)} 
          disabled={loading.value || stock.value <= 0}
          className="stock-btn"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </button>
        
        <div className="stock-value">
          <span className="stock-number">{stock.value}</span>
          <span className="stock-label">Stock</span>
        </div>
        
        <button 
          onClick={() => updateStock(1)} 
          disabled={loading.value}
          className="stock-btn"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      {errorMsg.value && <div className="stock-error">{errorMsg.value}</div>}

      <style>
        {`
          .stock-container {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .stock-controls {
            display: flex;
            align-items: center;
            background: #f2f2f7;
            padding: 4px;
            border-radius: 30px;
            gap: 4px;
          }

          .stock-btn {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-main);
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }

          .stock-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .stock-value {
            display: flex;
            flex-direction: column;
            align-items: center;
            min-width: 44px;
            padding: 0 4px;
          }

          .stock-number {
            font-size: 0.9rem;
            font-weight: 700;
            line-height: 1;
            color: var(--text-main);
          }

          .stock-label {
            font-size: 0.6rem;
            font-weight: 600;
            color: var(--text-dim);
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }

          .stock-error {
            color: var(--accent-red);
            font-size: 0.65rem;
            font-weight: 600;
            margin-top: 4px;
          }
        `}
      </style>
    </div>
  );
}
