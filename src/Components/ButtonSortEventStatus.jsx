export default function ButtonSortEventStatus({ filter, setFilter }) {
  const base =
    "px-4 py-2 rounded transition-colors"

  const active =
    "!bg-blue-600 !text-white"

  const inactive =
    ""

  return (
    <ul className="flex gap-4 mb-4">
      <li>
        <button
          onClick={() => setFilter("active")}
          className={`${base} ${
            filter === "active" ? active : inactive
          }`}
        >
          Активные мероприятия
        </button>
      </li>

      <li>
        <button
          onClick={() => setFilter("inactive")}
          className={`${base} ${
            filter === "inactive" ? active : inactive
          }`}
        >
          Прошедшие мероприятия
        </button>
      </li>

      <li>
        <button
          onClick={() => setFilter("all")}
          className={`${base} ${
            filter === "all" ? active : inactive
          }`}
        >
          Все
        </button>
      </li>
    </ul>
  )
}
