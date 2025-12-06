"use client"

import { useEffect, useState } from "react"
import { Loader2, RefreshCw } from "lucide-react"

export default function QuotesSection() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // const fetchQuote = async () => {
  //   setLoading(true)
  //   setError("")
  //   try {
  //     const response = await fetch("https://zenquotes.io/api/quotes" + Date.now())
  //     if (!response.ok) throw new Error("Failed to fetch")
  //     const data = await response.json()

  //     if (data && data.length > 0) {
  //       setQuote({
  //         content: data[0].q,
  //         author: data[0].a,
  //       })
  //     }
  //   } catch (err) {
  //     console.log("[v0] Error fetching quote:", err)
  //     setError("Unable to load quote. Please try again.")
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const fetchQuote = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch("https://dummyjson.com/quotes/random", {
        cache: "no-store",
      })
      if (!response.ok) throw new Error("Failed to fetch")

      const data = await response.json()

      setQuote({
        content: data.quote,
        author: data.author,
      })
    } catch (err) {
      console.log("[v0] Error fetching quote:", err)
      setError("Unable to load quote. Please try again.")
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-slate-700 p-8 rounded-lg shadow-md border border-teal-200 dark:border-teal-800 sticky top-20 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Daily Inspiration</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">A word of encouragement for your journey</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 size={24} className="text-teal-500 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-8 text-slate-600 dark:text-slate-300">
          <p className="mb-4">{error}</p>
          <button
            onClick={fetchQuote}
            className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      ) : quote ? (
        <div className="space-y-6">
          <blockquote className="border-l-4 border-teal-500 pl-4 py-2">
            <p className="text-lg italic text-slate-800 dark:text-slate-100 mb-4">"{quote.content}"</p>
            <footer className="text-sm text-slate-600 dark:text-slate-300">— {quote.author || "Unknown"}</footer>
          </blockquote>

          <button
            onClick={fetchQuote}
            className="w-full bg-white dark:bg-slate-700 border border-teal-300 dark:border-teal-700 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-slate-600 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} />
            Get New Quote
          </button>
        </div>
      ) : null}
    </div>
  )
}
