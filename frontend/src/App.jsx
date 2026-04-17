import { useState } from 'react'

const STATUS_LABELS = {
  EN_ATTENTE: 'En attente',
  EN_PREPARATION: 'En préparation',
  PRETE: 'Prête',
  SERVIE: 'Servie',
}

const STATUS_COLORS = {
  EN_ATTENTE: '#757575',
  EN_PREPARATION: '#e65100',
  PRETE: '#2e7d32',
  SERVIE: '#1565c0',
}

function StatusBadge({ status }) {
  return (
    <span
      className="status-badge"
      style={{ backgroundColor: STATUS_COLORS[status] ?? '#999' }}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  )
}

function OrderSummary({ order }) {
  const total = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )

  return (
    <div className="order-card">
      <div className="order-header">
        <h2>Commande #{order.id}</h2>
        <StatusBadge status={order.status} />
      </div>

      <table className="items-table">
        <thead>
          <tr>
            <th>Article</th>
            <th>Qté</th>
            <th>Prix unitaire</th>
            <th>Sous-total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td className="center">{item.quantity}</td>
              <td className="right">{item.unitPrice.toFixed(2)} €</td>
              <td className="right">
                {(item.unitPrice * item.quantity).toFixed(2)} €
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3} className="total-label">Total</td>
            <td className="right total-value">{total.toFixed(2)} €</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default function App() {
  const [inputId, setInputId] = useState('')
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSearch(e) {
    e.preventDefault()
    const id = inputId.trim()
    if (!id) return

    setLoading(true)
    setOrder(null)
    setError(null)

    try {
      const response = await fetch(`http://localhost:8080/api/orders/${id}`)
      if (response.status === 404) {
        setError(`Aucune commande trouvée avec l'identifiant "${id}".`)
        return
      }
      if (!response.ok) {
        setError('Une erreur serveur est survenue. Veuillez réessayer.')
        return
      }
      const data = await response.json()
      setOrder(data)
    } catch {
      setError('Impossible de contacter le serveur. Vérifiez que le backend est démarré.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="app-header">
        <h1>FoodLink</h1>
        <p>Suivez l'état de votre commande en temps réel</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Numéro de commande (ex: 1, 2, 3)"
          value={inputId}
          onChange={(e) => setInputId(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button" disabled={loading}>
          {loading ? 'Recherche...' : 'Rechercher'}
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Chargement en cours...</span>
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {order && <OrderSummary order={order} />}
    </div>
  )
}
