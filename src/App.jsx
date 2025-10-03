import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [newsData, setNewsData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('')

  useEffect(() => {
    const loadNewsData = async () => {
      try {
        const response = await fetch('/news_data.json')
        if (!response.ok) {
          throw new Error('Failed to load news data')
        }
        const data = await response.json()
        setNewsData(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadNewsData()
  }, [])

  // Filter news data based on search term and date
  const filteredNews = newsData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = selectedDate === '' || item.date === selectedDate
    return matchesSearch && matchesDate
  }).sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort by date, most recent first

  // Get unique dates for filter (sorted in reverse chronological order)
  const uniqueDates = [...new Set(newsData.map(item => item.date))].sort().reverse()

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <h2>Loading news data...</h2>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Error: {error}</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <h1>LinkedIn News Dashboard</h1>
        <p className="subtitle">Stay updated with the latest professional news</p>
      </header>

      <div className="filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search news titles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-select"
          >
            <option value="">All Dates</option>
            {uniqueDates.map(date => (
              <option key={date} value={date}>{date}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <span className="stat-number">{filteredNews.length}</span>
          <span className="stat-label">Articles Found</span>
        </div>
        <div className="stat">
          <span className="stat-number">{uniqueDates.length}</span>
          <span className="stat-label">Days Covered</span>
        </div>
      </div>

      <div className="news-grid">
        {filteredNews.map((item, index) => (
          <article key={index} className="news-card">
            <div className="news-date">{item.date}</div>
            <h3 className="news-title">
              {item.title === 'No title' ? 'Untitled Article' : item.title}
            </h3>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="news-link"
            >
              Read on LinkedIn →
            </a>
          </article>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="no-results">
          <h3>No articles found</h3>
          <p>Try adjusting your search terms or date filter</p>
        </div>
      )}
    </div>
  )
}

export default App
