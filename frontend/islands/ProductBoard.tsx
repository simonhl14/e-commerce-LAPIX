import { useSignal, useComputed } from "@preact/signals";
import { Product, createProduct, updateProduct, deleteProduct } from "../utils/api.ts";
import ProductCard from "./ProductCard.tsx";

interface Props {
  initialProducts: Product[];
}

export default function ProductBoard({ initialProducts }: Props) {
  const products = useSignal<Product[]>(initialProducts);
  const loading = useSignal(false);
  const errorMsg = useSignal("");
  const searchQuery = useSignal("");
  const showForm = useSignal(false);
  const showDeleteModal = useSignal(false);
  const productToDelete = useSignal<Product | null>(null);

  // Form state
  const isEditing = useSignal(false);
  const currentId = useSignal<number | null>(null);
  const formName = useSignal("");
  const formPrice = useSignal("");
  const formStock = useSignal("0");

  const filteredProducts = useComputed(() => {
    const query = searchQuery.value.toLowerCase();
    if (!query) return products.value;
    return products.value.filter(p => p.name.toLowerCase().includes(query));
  });

  const resetForm = () => {
    formName.value = "";
    formPrice.value = "";
    formStock.value = "0";
    currentId.value = null;
    isEditing.value = false;
    showForm.value = false;
    errorMsg.value = "";
  };

  const handleCreateOrUpdate = async (e: Event) => {
    e.preventDefault();
    loading.value = true;
    errorMsg.value = "";
    try {
      const data = {
        name: formName.value,
        price: parseFloat(formPrice.value),
        stock: parseInt(formStock.value, 10),
      };

      if (isEditing.value && currentId.value) {
        const updated = await updateProduct(currentId.value, data);
        products.value = products.value.map(p => p.id === currentId.value ? { ...p, ...updated } : p);
      } else {
        const created = await createProduct(data);
        products.value = [created, ...products.value];
      }
      resetForm();
    } catch (err: any) {
      errorMsg.value = err.message || "Error al procesar el producto";
    } finally {
      loading.value = false;
    }
  };

  const openForm = (p?: Product) => {
    if (p) {
      isEditing.value = true;
      currentId.value = p.id;
      formName.value = p.name;
      formPrice.value = p.price.toString();
      formStock.value = p.stock.toString();
    } else {
      isEditing.value = false;
      formName.value = "";
      formPrice.value = "";
      formStock.value = "0";
    }
    showForm.value = true;
  };

  const handleDeleteClick = (p: Product | number) => {
    const product = typeof p === 'number' ? products.value.find(item => item.id === p) : p;
    if (product) {
      productToDelete.value = product;
      showDeleteModal.value = true;
    }
  };

  const confirmDelete = async () => {
    if (!productToDelete.value) return;
    loading.value = true;
    try {
      await deleteProduct(productToDelete.value.id);
      products.value = products.value.filter(p => p.id !== productToDelete.value!.id);
      showDeleteModal.value = false;
      productToDelete.value = null;
    } catch (err: any) {
      errorMsg.value = err.message || "Error al eliminar";
    } finally {
      loading.value = false;
    }
  };

  return (
    <div className="board-container">
      {/* Header */}
      <div className="board-header">
        <h1 className="title">Mis Productos</h1>
        <button className="header-add-btn" onClick={() => openForm()}>
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="white" stroke-width="3" stroke-linecap="round"/>
            </svg>
        </button>
      </div>

      {/* Content */}
      <div className="board-content">
        {filteredProducts.value.length === 0 ? (
          <div className="empty-state">
            <p>No se encontraron productos.</p>
            {!searchQuery.value && (
              <button onClick={() => openForm()} className="add-initial-btn">Añadir tu primer producto</button>
            )}
          </div>
        ) : (
          filteredProducts.value.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onEdit={openForm} 
              onDelete={() => handleDeleteClick(p)}
              loading={loading.value}
            />
          ))
        )}
      </div>

      {/* Form Modal Overlay */}
      {showForm.value && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{isEditing.value ? "Editar Producto" : "Nuevo Producto"}</h2>
              <button onClick={resetForm} className="close-btn">&times;</button>
            </div>
            <form onSubmit={handleCreateOrUpdate}>
              <div className="form-group">
                <label>Nombre del Producto</label>
                <input required type="text" placeholder="Ej: Redmi A9" value={formName.value} onInput={(e) => formName.value = (e.target as HTMLInputElement).value} />
              </div>
              <div className="form-group">
                <label>Precio (DA)</label>
                <input required type="number" step="0.01" min="0" placeholder="0.00" value={formPrice.value} onInput={(e) => formPrice.value = (e.target as HTMLInputElement).value} />
              </div>
              {!isEditing.value && (
                <div className="form-group">
                  <label>Stock Inicial</label>
                  <input required type="number" min="0" placeholder="0" value={formStock.value} onInput={(e) => formStock.value = (e.target as HTMLInputElement).value} />
                </div>
              )}
              {errorMsg.value && <p className="error-text">{errorMsg.value}</p>}
              <button type="submit" disabled={loading.value} className="submit-btn">
                {loading.value ? "Procesando..." : (isEditing.value ? "Guardar Cambios" : "Crear Producto")}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal.value && (
        <div className="modal-overlay" onClick={() => { showDeleteModal.value = false; productToDelete.value = null; }}>
          <div className="modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-body text-center">
              <div className="warning-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#ff3b30" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <h3>¿Eliminar producto?</h3>
              <p>Estás a punto de eliminar <strong>{productToDelete.value?.name}</strong>. Esta acción no se puede deshacer.</p>
            </div>
            <div className="modal-actions-grid">
              <button 
                onClick={() => { showDeleteModal.value = false; productToDelete.value = null; }} 
                className="cancel-btn"
              >
                Cancelar
              </button>
              <button 
                onClick={confirmDelete} 
                className="confirm-delete-btn"
                disabled={loading.value}
              >
                {loading.value ? "Eliminando..." : "Sí, Eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          .board-container {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
            padding: 24px 16px;
          }

          @media (min-width: 768px) {
            .board-container {
              padding: 40px;
            }
          }
 
          .board-header {
            margin-bottom: 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .header-add-btn {
            width: 48px;
            height: 48px;
            background: var(--accent-black);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          }

          .header-add-btn:hover {
            transform: scale(1.05);
            background: #333;
          }

          .board-content {
            flex-grow: 1;
            padding-bottom: 40px;
            display: grid;
            grid-template-columns: 1fr;
            gap: 16px;
          }

          @media (min-width: 768px) {
            .board-content {
              grid-template-columns: repeat(2, 1fr);
              gap: 24px;
            }
          }

          @media (min-width: 1024px) {
            .board-content {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          .empty-state {
            text-align: center;
            padding: 64px 20px;
            color: var(--text-dim);
          }

          .initial-add-btn {
            background: var(--accent-black);
            color: white;
            padding: 12px 24px;
            border-radius: var(--radius-sm);
            margin-top: 16px;
            font-weight: 600;
          }


          /* Modal */
          .modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.4);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: flex-end;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.2s ease;
          }

          @media (min-width: 768px) {
            .modal-overlay {
              align-items: center;
            }
          }

          .modal-content {
            background: white;
            width: 100%;
            max-width: 500px;
            border-radius: 30px 30px 0 0;
            padding: 24px;
            animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }

          @media (min-width: 768px) {
            .modal-content {
              border-radius: 24px;
              animation: zoomIn 0.3s ease;
            }
          }

          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
          @keyframes zoomIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }

          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
          }

          .modal-header h2 { margin: 0; font-size: 1.4rem; }
          .close-btn { background: #f2f2f7; width: 32px; height: 32px; border-radius: 50%; font-size: 20px; display: flex; align-items: center; justify-content: center; }

          .form-group { margin-bottom: 16px; }
          .form-group label { display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-dim); margin-bottom: 6px; }
          .form-group input { 
            width: 100%; height: 48px; background: #f2f2f7; border: none; border-radius: var(--radius-sm); padding: 0 16px; font-family: inherit; font-size: 1rem;
          }

          .submit-btn {
            width: 100%; height: 52px; background: var(--accent-black); color: white; border-radius: var(--radius-sm); font-weight: 700; font-size: 1rem; margin-top: 12px;
          }

          .error-text { color: var(--accent-red); font-size: 0.85rem; margin-top: 8px; }

          /* Delete Modal Specifics */
          .delete-modal {
            max-width: 400px;
            border-radius: 28px !important;
            text-align: center;
          }

          .modal-body {
            padding: 8px 0 24px 0;
          }

          .warning-icon {
            margin-bottom: 16px;
            background: #fff1f0;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px auto;
          }

          .modal-body h3 {
            margin: 0 0 12px 0;
            font-size: 1.5rem;
            color: var(--text-main);
          }

          .modal-body p {
            margin: 0;
            color: var(--text-dim);
            line-height: 1.6;
            font-size: 0.95rem;
          }

          .modal-actions-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 8px;
          }

          .cancel-btn {
            background: #f2f2f7;
            color: var(--text-main);
            height: 48px;
            border-radius: 14px;
            font-weight: 600;
          }

          .confirm-delete-btn {
            background: var(--accent-red);
            color: white;
            height: 48px;
            border-radius: 14px;
            font-weight: 600;
          }

          .text-center { text-align: center; }
        `}
      </style>
    </div>
  );
}
