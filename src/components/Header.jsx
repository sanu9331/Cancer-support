export default function Header() {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-teal-100 dark:border-teal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              ✓
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Cancer Care Support</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              Resources
            </a>
            <a
              href="#"
              className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
