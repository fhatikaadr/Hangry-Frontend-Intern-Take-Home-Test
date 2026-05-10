export default function Header() {
  return (
    <header className="border-b" style={{backgroundColor: '#F8F8F6', borderColor: 'rgba(220,219,213,0.95)'}}>
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center px-4 py-3">
        <h1 className="justify-self-start text-lg font-bold tracking-tight text-gray-900 font-sans">
          Expense Tracker
        </h1>

        <nav className="flex items-center gap-2">
          <a href="#" className="text-sm font-medium font-sans text-gray-700 px-3 py-1 rounded-md bg-white border border-[rgba(220,219,213,0.95)] shadow-sm">Transaction</a>
          <a href="#" className="text-sm font-medium font-sans text-gray-500 px-3 py-1 rounded-md hover:bg-gray-50">Accounts</a>
          <a href="#" className="text-sm font-medium font-sans text-gray-500 px-3 py-1 rounded-md hover:bg-gray-50">Settings</a>
        </nav>

        <div className="justify-self-end flex items-center gap-2 text-sm font-semibold text-gray-700 font-sans">
          <span className="h-3 w-3 rounded-full bg-gray-200" aria-hidden="true" />
          <span>My Name</span>
        </div>
      </div>
    </header>
  )
}
