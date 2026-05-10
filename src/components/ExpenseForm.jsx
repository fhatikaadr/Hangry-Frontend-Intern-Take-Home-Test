import { useState, useRef } from 'react'

export default function ExpenseForm({ onAddExpense, categories, accounts }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    account: '',
    category: '',
    note: '',
    amount: '',
    type: 'expense'
  })

  const [showAccountDropdown, setShowAccountDropdown] = useState(false)
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  const [accountSearch, setAccountSearch] = useState('')
  const [categorySearch, setCategorySearch] = useState('')

  const dateInputRef = useRef(null)
  const accountInputRef = useRef(null)
  const categoryInputRef = useRef(null)
  const noteInputRef = useRef(null)
  const amountInputRef = useRef(null)

  const filteredAccounts = accounts.filter(acc =>
    acc.toLowerCase().includes(accountSearch.toLowerCase())
  )

  const filteredCategories = categories.filter(cat =>
    cat.toLowerCase().includes(categorySearch.toLowerCase())
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    if (name === 'account') {
      setAccountSearch(value)
      setShowAccountDropdown(true)
    }
    if (name === 'category') {
      setCategorySearch(value)
      setShowCategoryDropdown(true)
    }
  }

  const handleSelectAccount = (account) => {
    setFormData(prev => ({
      ...prev,
      account: account
    }))
    setShowAccountDropdown(false)
    setAccountSearch('')
    categoryInputRef.current?.focus()
  }

  const handleSelectCategory = (category) => {
    setFormData(prev => ({
      ...prev,
      category: category
    }))
    setShowCategoryDropdown(false)
    setCategorySearch('')
    noteInputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    // Tab to next field
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault()
      if (e.target === dateInputRef.current) accountInputRef.current?.focus()
      else if (e.target === accountInputRef.current) categoryInputRef.current?.focus()
      else if (e.target === categoryInputRef.current) noteInputRef.current?.focus()
      else if (e.target === noteInputRef.current) amountInputRef.current?.focus()
      else if (e.target === amountInputRef.current) handleSubmit(e)
    }

    // Shift+Tab to previous field
    if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault()
      if (e.target === accountInputRef.current) dateInputRef.current?.focus()
      else if (e.target === categoryInputRef.current) accountInputRef.current?.focus()
      else if (e.target === noteInputRef.current) categoryInputRef.current?.focus()
      else if (e.target === amountInputRef.current) noteInputRef.current?.focus()
    }

    // Enter to submit from any field
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.account || !formData.category || !formData.amount) {
      return
    }

    onAddExpense({
      ...formData,
      amount: parseInt(formData.amount, 10)
    })

    setFormData({
      date: new Date().toISOString().split('T')[0],
      account: '',
      category: '',
      note: '',
      amount: '',
      type: 'expense'
    })
    setAccountSearch('')
    setCategorySearch('')
    dateInputRef.current?.focus()
  }

  return (
    <div className="-mx-4 bg-[#F9F8F6]">
      <div className="flex items-center gap-3 px-4 pt-2 pb-4 border-b-2 border-[rgba(220,219,213,0.95)] bg-[#FAF9F9] text-sm whitespace-nowrap overflow-x-auto">
        <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded font-sans font-semibold">Expense</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600">Tab</span>
        <span className="text-gray-500">Next</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600">Enter</span>
        <span className="text-gray-500">Submit</span>
        <span className="text-gray-300">|</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600">⌘←</span>
        <span className="text-gray-500">Back</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600">⌘→</span>
        <span className="text-gray-500">Fwd</span>
        <span className="text-gray-300">|</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600">T</span>
        <span className="text-gray-500">Today</span>
        <span className="inline-flex items-center px-2 py-0.5 bg-white border border-[rgba(220,219,213,0.6)] rounded text-gray-600 ml-1">Y</span>
        <span className="text-gray-500">Yesterday</span>
      </div>

      <div className="grid grid-cols-5 divide-x-2 divide-[rgba(220,219,213,0.95)] border-b-2 border-[rgba(220,219,213,0.95)] bg-[#FAF9F9]">
        <div className="px-4 py-3">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-3">DATE</label>
            <input
            ref={dateInputRef}
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="w-full border-b-2 border-black bg-transparent px-0 pb-1 pt-0 font-mono text-sm text-gray-900 outline-none"
          />
        </div>

        <div className="px-4 py-3 relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-3">ACCOUNT</label>
          <input
            ref={accountInputRef}
            type="text"
            name="account"
            placeholder="-"
            value={showAccountDropdown ? accountSearch : formData.account}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowAccountDropdown(true)}
            onBlur={() => setTimeout(() => setShowAccountDropdown(false), 200)}
            className="w-full border-b border-[rgba(220,219,213,0.6)] bg-transparent px-0 pb-1 pt-0 font-mono text-sm text-gray-900 outline-none"
          />

          {showAccountDropdown && filteredAccounts.length > 0 && (
            <div className="absolute left-4 right-4 top-[78px] z-10 rounded-md border border-[#E5E7EB] bg-white shadow-lg">
              {filteredAccounts.map((acc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectAccount(acc)}
                  className="block w-full px-3 py-2 text-left text-sm hover:bg-gray-50"
                >
                  {acc}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-3 relative">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-3">CATEGORY</label>
          <input
            ref={categoryInputRef}
            type="text"
            name="category"
            placeholder="-"
            value={formData.category}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowCategoryDropdown(true)}
            onBlur={() => setTimeout(() => setShowCategoryDropdown(false), 200)}
            className="w-full border-b border-[rgba(220,219,213,0.6)] bg-transparent px-0 pb-1 pt-0 font-mono text-sm text-gray-900 outline-none"
          />

          {showCategoryDropdown && filteredCategories.length > 0 && (
            <div className="absolute left-4 right-4 top-[78px] z-10 rounded-md border border-[#E5E7EB] bg-white shadow-lg">
              {filteredCategories.map((cat, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50"
                >
                  <span className="font-mono text-xs text-gray-500">{idx + 1}.</span>
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-3">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-3">NOTE</label>
          <input
            ref={noteInputRef}
            type="text"
            name="note"
            placeholder="-"
            value={formData.note}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="w-full border-b border-[rgba(220,219,213,0.6)] bg-transparent px-0 pb-1 pt-0 font-mono text-sm text-gray-900 outline-none"
          />
        </div>

        <div className="px-4 py-3">
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-3">AMOUNT</label>
          <input
            ref={amountInputRef}
            type="number"
            name="amount"
            placeholder="-"
            value={formData.amount}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="w-full border-b border-[rgba(220,219,213,0.6)] bg-transparent px-0 pb-1 pt-0 font-mono text-sm text-gray-900 outline-none"
          />
        </div>
      </div>

    </div>
  )
}
