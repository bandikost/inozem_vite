import { Link } from "react-router-dom"
import { useEvents } from "./Context/EventsContext"
import ButtonSortEventStatus from "./Components/ButtonSortEventStatus"
import { useState } from "react"

export default function App() {
  const { events } = useEvents()
  const [filter, setFilter] = useState("all")
  
  const filteredEvents = events.filter(event => {
    if (filter === "active") return event.active
    if (filter === "inactive") return !event.active
    return true
  })

  return (
    <div className="mt-20 flex flex-col gap-4">
      <ButtonSortEventStatus filter={filter} setFilter={setFilter} />
    
        {filteredEvents.map(note => (
        <div key={note.id} className="flex flex-col w-40">
          <Link to={`/events/${note.id}`}>
            {note.name}
          </Link> 
          <time className="text-gray-400 text-xs">{new Date(note.date).toLocaleDateString()}</time>  
        </div>
      ))}

      
    </div>
  )
}
