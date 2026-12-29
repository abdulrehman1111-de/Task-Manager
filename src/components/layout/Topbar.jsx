import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

// Searches tasks: Enter opens the task list with the query applied.
function Topbar({ variant }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const search = () => {
    const q = query.trim()
    navigate(`/${variant}/tasks${q ? `?q=${encodeURIComponent(q)}` : ''}`)
    setQuery('')
  }

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-canvas px-4 md:px-6">
      <div className="w-full max-w-md">
        <Input
          variant="filled"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onPressEnter={search}
          prefix={<SearchOutlined className="text-ink-3" />}
          placeholder="Search tasks and press Enter…"
          aria-label="Search all tasks"
        />
      </div>
    </header>
  )
}

export default Topbar
