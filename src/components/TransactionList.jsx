import { ArrowDownRight, Trash2 } from 'lucide-react'

export default function TransactionList({ expenses, onDelete }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Food': '🍔',
      'Shopping': '🛍️',
      'Gift': '🎁',
      'Transport': '🚗',
      'Entertainment': '🎬'
    }
    return icons[category] || '📌'
  }

  const totalToday = expenses
    .filter(expense => !expense.isSeed)
    .reduce((sum, expense) => sum + expense.amount, 0)

  if (expenses.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-gray-500">
        <p className="text-sm">Tidak ada transaksi</p>
      </div>
    )
  }

  return (
    <div className="-mx-4 bg-[#F9F8F6] px-4">
      <div className="px-6 py-2 bg-transparent" style={{borderColor: 'rgba(220,219,213,0.95)'}}>
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-600">
            <span className="font-sans">TODAY</span>
          </p>
          {totalToday > 0 && (
            <p className="text-sm font-semibold text-green-600 font-mono">
              +{formatCurrency(totalToday)}
            </p>
          )}
        </div>
      </div>
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="bg-white rounded-2xl shadow-sm mb-2 px-3 py-2.5 border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between group"
        >
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="self-center flex-shrink-0 h-8 w-8 rounded-full bg-[#EAF6E8] flex items-center justify-center text-[#62B36B]">
              <ArrowDownRight size={14} strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <p className="font-semibold text-sm text-blue-600 font-sans">
                  {expense.account}
                </p>
                <span className="text-gray-300 font-sans">/</span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-mono">
                  <span aria-hidden="true">{getCategoryIcon(expense.category)}</span>
                  <span className="font-sans">{expense.category}</span>
                </span>
              </div>
              <p className="text-base leading-none text-gray-900 font-sans font-medium">
                {expense.note}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 ml-4 flex-shrink-0">
            <p className="font-normal text-sm text-gray-900 w-28 text-right font-mono">
              {formatCurrency(expense.isSeed ? 500000 : expense.amount)}
            </p>

            <button
              onClick={() => onDelete(expense.id)}
              className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
              title="Hapus transaksi"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
