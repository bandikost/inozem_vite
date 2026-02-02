import { useParams } from "react-router-dom";
import { useEvents } from "../Context/EventsContext";

export const NotePage = () => {
    const {id} = useParams()
    const {events} = useEvents()

    const filteredEvents = events.filter(ev => ev.id === Number(id))

  return (
    <section className="p-10">
      <h1 className="text-3xl font-bold">{filteredEvents[0]?.name || "Note Page"}</h1>
        {filteredEvents.map(ev => (
          <div key={ev.id} className="mt-2 flex flex-col gap-2">
              <time>{new Date(ev.date).toLocaleDateString()}</time> 
              <p>{ev.text}</p>
          </div>
        ))}
    </section>
  )
}