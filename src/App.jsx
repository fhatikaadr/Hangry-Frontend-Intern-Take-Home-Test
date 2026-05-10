import { useState } from 'react'
import Header from './components/Header'
import ExpenseForm from './components/ExpenseForm'
import TransactionList from './components/TransactionList'
import FilterTabs from './components/FilterTabs'
import Summary from './components/Summary'

function App() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      date: '2026-04-29',
      account: 'BCA',
      category: 'Gift',
      note: 'Dari Robin',
      amount: 250000,
      type: 'expense',
      isSeed: true
    },
    {
      id: 2,
      date: '2026-04-29',
      account: 'BCA',
      category: 'Gift',
      note: 'Dari Robin',
      amount: 500000,
      type: 'income',
      isSeed: true
    },
    {
      id: 3,
      date: '2026-04-29',
      account: 'BCA',
      category: 'Gift',
      note: 'Dari Robin',
      amount: 0,
      type: 'expense',
      isSeed: true
    }
  ])

  const [filterType, setFilterType] = useState('by-date')
  const [searchQuery, setSearchQuery] = useState('')

  const accounts = ['BCA', 'JAGO']
  const categories = ['Food', 'Shopping']

  const handleAddExpense = (newExpense) => {
    const expense = {
      id: Math.max(...expenses.map(e => e.id), 0) + 1,
      ...newExpense,
      date: newExpense.date || new Date().toISOString().split('T')[0],
      isSeed: false
    }
    setExpenses([...expenses, expense])
  }

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = 
      expense.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.account.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesSearch
  })

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (filterType === 'by-date') {
      return new Date(b.date) - new Date(a.date)
    }
    return 0
  })

  const totalExpense = expenses.reduce((sum, e) => sum + (e.type === 'expense' ? e.amount : 0), 0)
  const totalIncome = expenses.reduce((sum, e) => sum + (e.type === 'income' ? e.amount : 0), 0)

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <Header />

      <main className="flex-1 flex justify-center">
        <div className="w-full max-w-3xl flex flex-col bg-[#F9F8F6] border border-[rgba(220,219,213,0.6)] rounded-md overflow-hidden p-4">
          {/* Form Row */}
          <ExpenseForm 
            onAddExpense={handleAddExpense}
            categories={categories}
            accounts={accounts}
          />

          {/* Summary */}
          <Summary 
            totalExpense={totalExpense}
            totalIncome={totalIncome}
          />

          {/* Filters and Search */}
          <FilterTabs 
            filterType={filterType}
            onFilterChange={setFilterType}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Transactions */}
          <TransactionList 
            expenses={sortedExpenses}
            onDelete={handleDeleteExpense}
          />
        </div>
      </main>
    </div>
  )
}

export default App

