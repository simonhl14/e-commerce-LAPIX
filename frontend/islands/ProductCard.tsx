import { useSignal } from "@preact/signals";
import { Product } from "../utils/api.ts";
import StockManager from "./StockManager.tsx";

interface Props {
  product: Product;
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
  loading: boolean;
}

export default function ProductCard({ product, onEdit, onDelete, loading }: Props) {
  const isExpanded = useSignal(false);

  const toggleExpand = () => {
    isExpanded.value = !isExpanded.value;
  };

  const formattedPrice = parseFloat(product.price as string).toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }) + " DA"; // Usando DA como en la imagen de referencia (Dinar Argelino) o adaptarlo

  return (
    <div className={`product-card ${isExpanded.value ? 'is-expanded' : ''}`}>
      <div className="card-main" onClick={toggleExpand}>
        <div className="image-container">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 16L8.586 11.414C8.961 11.039 9.369 10.85 9.777 10.85C10.185 10.85 10.593 11.039 10.968 11.414L15 15.446L18.586 11.86C18.961 11.485 19.369 11.296 19.777 11.296C20.185 11.296 20.593 11.485 20.968 11.86L22 12.892V17C22 18.104 21.104 19 20 19H4C2.896 19 2 18.104 2 17V7C2 5.896 2.896 5 4 5H11L13 7H20C21.104 7 22 7.896 22 9V10L10.968 10.414L4 16Z" fill="#1c1c1e" fill-opacity="0.1"/>
            <rect x="2" y="4" width="20" height="16" rx="3" stroke="#1c1c1e" stroke-width="1.5"/>
            <circle cx="8.5" cy="8.5" r="1.5" stroke="#1c1c1e" stroke-width="1.5"/>
            <path d="M2.5 17L9.29289 10.2071C9.68342 9.81658 10.3166 9.81658 10.7071 10.2071L14.5 14L18.2929 10.2071C18.6834 9.81658 19.3166 9.81658 19.7071 10.2071L21.5 12" stroke="#1c1c1e" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-date">{new Date().toLocaleDateString('es-ES')}</p>
          <p className="product-price">{formattedPrice}</p>
        </div>
        <div className="expand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: isExpanded.value ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}>
            <path d="M6 9L12 15L18 9" stroke="#8e8e93" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      {isExpanded.value && (
        <div className="card-actions">
          <button className="btn-delete" onClick={(e) => { e.stopPropagation(); onDelete(product.id); }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Delete
          </button>
          <button className="btn-edit" onClick={(e) => { e.stopPropagation(); onEdit(product); }}>
            Edit
          </button>
          <div className="card-stock-manager">
            <StockManager product={product} />
          </div>
        </div>
      )}

      <style>
        {`
          .product-card {
            background: var(--card-bg);
            border-radius: var(--radius-md);
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            border: 1px solid transparent;
          }

          .product-card.is-expanded {
            box-shadow: var(--shadow-soft);
            background: #fdfdfd;
          }

          .card-main {
            padding: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
          }

          @media (min-width: 768px) {
            .card-main {
              padding: 16px;
              gap: 16px;
            }
          }

          .image-container {
            width: 60px;
            height: 60px;
            background: #fff;
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.03);
            border: 1px solid #f0f0f2;
            flex-shrink: 0;
          }

          @media (min-width: 768px) {
            .image-container {
              width: 70px;
              height: 70px;
            }
          }

          .product-info {
            flex-grow: 1;
            min-width: 0;
          }

          .product-name {
            margin: 0;
            font-size: 1.05rem;
            font-weight: 600;
            color: var(--text-main);
          }

          .product-date {
            margin: 2px 0;
            font-size: 0.75rem;
            color: var(--text-dim);
          }

          .product-price {
            margin: 2px 0 0 0;
            font-size: 0.95rem;
            font-weight: 700;
            color: var(--text-main);
          }

          .expand-icon {
            padding: 4px;
          }

          .card-actions {
            padding: 0 16px 16px 16px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 12px;
            animation: slideDown 0.3s ease-out;
          }

          .card-stock-manager {
             margin-right: auto;
          }

          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .btn-delete {
            background: transparent;
            color: var(--accent-red);
            font-weight: 600;
            font-size: 0.9rem;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 10px 16px;
          }

          .btn-edit {
            background: var(--accent-black);
            color: white;
            padding: 10px 32px;
            border-radius: 4px;
            font-weight: 700;
            font-size: 0.9rem;
          }

          .btn-edit:hover {
            opacity: 0.9;
          }
        `}
      </style>
    </div>
  );
}
