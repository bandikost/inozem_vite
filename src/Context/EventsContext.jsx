import { createContext, useContext, useEffect, useState } from "react"
import axios from "axios"

const EventsContext = createContext(null)

export const useEvents = () => useContext(EventsContext)

export function EventsProvider({ children }) {
  const [events, setEvents] = useState([])

  useEffect(() => {
    axios.get("http://localhost:5000/events")
      .then(res => setEvents(res.data))
      .catch(console.error)
  }, [])

  const addEvent = async ({ name, date }) => {
    const res = await axios.post("http://localhost:5000/add", { name, date })

    setEvents(prev => [
      ...prev,
      {
        id: res.data.id,
        name,
        date,
        done: false
      }
    ])
  }

  const updateEvent = async ({id, active}) => {
    await axios.put("http://localhost:5000/update", { id, active })
    setEvents(prev => prev.map(ev => ev.id === id ? { ...ev, active } : ev))
  }


  return (
    <EventsContext.Provider value={{ events, addEvent, updateEvent }}>
      {children}
    </EventsContext.Provider>
  )
}
