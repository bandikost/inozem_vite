import { db } from "../config/db.js";

export const getIdEvents= async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query("select * from mero where id = ?", [id])
        if (rows.length === 0) return res.status(404).json({ error: "Event not found" })
        res.json(rows)
    }
    catch(err) {
        console.error(err)
        res.status(500).json({ error: "Ошибка сервера" })
    }
    
}

export const getEvents = async (req, res) => {
    try {
        const [rows] = await db.query("select * from mero")
        res.json(rows)
    }
    catch(err) {
        console.error(err)
        res.status(500).json({ error: "Ошибка сервера" })
    }
    
}

export const addEvents = async (req, res) => {
    try {
        const { name, date } = req.body
        const [results] = await db.query("insert into mero (name, date) values (?, ?)", [name, date])
        res.json({message: `Мероприятие добавлено: ${name}`, id: results.insertId})
    }
    catch(error) {
        console.error(error);
        res.status(500).json({ message: "Ошибка сервера" });
    }
}

export const updateEvents = async (req, res) => {
    try {
       const {active, id} = req.body  

       if (typeof active === "undefined" || !id) {
        return res.status(400).json({ message: "active or id missing" })
    }

        const [update] = await db.query("update mero set active = ? where id = ?", [active, id])
        res.json({ success: true, affectedRows: update.affectedRows })
    }
    catch(error) {
        console.error(error);
        res.status(500).json({ message: `${error}` });
    }
    
}