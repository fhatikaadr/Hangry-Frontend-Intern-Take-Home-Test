export default function Summary({ totalExpense, totalIncome }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value)
  }

  return (
    <div className="-mx-4 bg-[#F8F8F6] overflow-hidden border-b-2 border-[rgba(220,219,213,0.95)]">
      <div className="grid grid-cols-3 divide-x-2 divide-[rgba(220,219,213,0.95)]">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-600">
            <span>EXPENSE</span>
            <span className="text-gray-500">↗</span>
          </div>
          <div className="font-mono text-base font-medium" style={{color: '#EC221F'}}>
            {formatCurrency(totalExpense)}
          </div>
        </div>

        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-600">
            <span>INCOME</span>
            <span className="text-gray-500">↘</span>
          </div>
          <div className="font-mono text-base font-medium" style={{color: '#14AE5C'}}>
            {formatCurrency(totalIncome)}
          </div>
        </div>

        <div className="flex items-center justify-between px-4 py-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            TOTAL
          </div>
          <div className="font-mono text-base font-medium" style={{color: '#14AE5C'}}>
            {formatCurrency(totalIncome - totalExpense)}
          </div>
        </div>
      </div>
    </div>
  )
}
