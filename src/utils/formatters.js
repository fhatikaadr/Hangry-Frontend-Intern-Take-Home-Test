// Format number to Indonesian Rupiah currency format
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value)
}

// Format date to Indonesian format
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

// Get category emoji icon
export const getCategoryIcon = (category) => {
  const icons = {
    'Food': '🍔',
    'Shopping': '🛍️',
    'Gift': '🎁',
    'Transport': '🚗',
    'Entertainment': '🎬'
  }
  return icons[category] || '📌'
}
