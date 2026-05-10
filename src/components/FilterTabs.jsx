import { Search } from 'lucide-react'

export default function FilterTabs({ filterType, onFilterChange, searchQuery, onSearchChange }) {
  const filterOptions = [
    { id: 'by-date', label: 'By Date' },
    { id: 'by-category', label: 'By Category' },
    { id: 'by-account', label: 'By Account' }
  ]

  return (
    <div className="-mx-4 px-6 py-4 bg-[#F9F8F6] border-b-2 border-[rgba(220,219,213,0.95)] flex justify-between items-center">
      <div className="flex items-center gap-3">
        {filterOptions.map(option => (
          <button
            key={option.id}
            onClick={() => onFilterChange(option.id)}
            className={`rounded-full px-3 py-1 text-sm font-semibold transition-all ${
              filterType === option.id
                ? 'bg-white text-gray-900 shadow-[0_1px_6px_rgba(0,0,0,0.12)]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search transaction"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 pr-4 py-2 border border-gray-300 rounded-full text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-900"
        />
      </div>
    </div>
  )
}
