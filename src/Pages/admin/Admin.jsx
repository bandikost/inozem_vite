import { useEffect, useState } from "react"
import { useEvents } from "../../Context/EventsContext"
import { Link } from "react-router-dom"

const ADMIN_NAME = import.meta.env.VITE_ADMIN_NAME
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD

export function Admin() {
  const { addEvent, events, updateEvent } = useEvents()

  const [name, setName] = useState("")
  const [date, setDate] = useState("")

  // Login admin
  const [nameLogin, setNameLogin] = useState("") 
  const [password, setPassword] = useState("")

  const [statusText, setStatusText] = useState("")
  const [status, setStatus] = useState(() => { 
    const saved = localStorage.getItem("status") 
    return saved ? JSON.parse(saved) : false 
  })

  useEffect(() => { 
    localStorage.setItem("status", JSON.stringify(status)) 
  }, [status])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim() || !date.trim()) return

    try {
      await addEvent({ name, date })
      setName("")
      setDate("")
      setStatusText("Мероприятие добавлено")
    } catch {
      setStatusText("Ошибка при добавлении")
    }
  }

  const handleUpdateStatus = (id, active) => {
    updateEvent({ id, active })
  }

  const Login = (e) => {  
    if(!nameLogin.trim() || !password.trim()) return 

    if (nameLogin !== ADMIN_NAME || password !== ADMIN_PASSWORD) { 
      e.preventDefault() 
      setStatus(false) 
      setStatusText("Ошибка! Не правильные данные") 
    } 
    else {
      setStatus(true)
    }
  }
  

  return (
    <section className="flex items-center justify-center">
      {status ? (
        <div className="flex flex-col items-center">
          <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 w-72 h-62 border p-4">
            <label className="mt-4">
              <input className="border rounded w-full h-10 px-2" placeholder="name" type="name" value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label>
              <input className="border rounded w-full h-10 px-2" placeholder="date"  type="date" value={date} onChange={e => setDate(e.target.value)} />
            </label>
          <button className="h-10" type="submit">Добавить</button>       
        </form> 

          <p style={status ? {color: "green"} : { color: "red" } }>{statusText}</p>

          {events.map(note => (
        <div key={note.id} className="flex items-center">
          <Link
            to={`/events/${note.id}`}
            style={!note.active ? { textDecoration: "line-through" } : {}}
          >
            {note.name} - {note.active ? "active" : "inactive"}
          </Link>
        <button onClick={() => handleUpdateStatus(note.id, !note.active)}>update status</button>
          
        </div>
      ))}
        </div>
        ) : (  
        <> 
        <form onSubmit={Login} className="grid grid-cols-1 px-4 items-center border w-48 h-48" > 
            <input value={nameLogin} onChange={(e) => setNameLogin(e.target.value)} className="border px-1" 
            placeholder="name" 
            autoComplete="username" 
            /> 
            <input type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} className="border px-1" 
            placeholder="password" 
            autoComplete="current-password" 
            /> 
            <button type="submit">Авторизация</button> 
          </form> 
          <p style={status ? {color: "green"} : { color: "red" } }>{statusText}</p> 
          </> 
        )}
      
    </section>
    
  )
}
