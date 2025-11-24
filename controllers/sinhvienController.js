import { sinhvienRepo } from "../repositories/sinhvien.js";
export const getSinhviens = async (req, res) => {
  try {
    const sinhviens = await sinhvienRepo.getSinhviens();
    res.json(sinhviens);
    } catch (err) {
    res.status(500).json({ message: err.message });
 }};

 //thêm sinh viên
 export const postSinhvien = async (req, res) => {
   try {
        const { name, age, major } = req.body;
        const db = await pool;
        const [result] = await db.query(
            "INSERT INTO Sinhvien (name, age, major) VALUES (?, ?, ?)",
            [name, age, major]
        );
        res.status(201).json({ id: result.insertId, name, age, major });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//cập nhật sinh viên
export const updateSinhvien = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, age, major } = req.body; 
        const db = await pool;
        const [result] = await db.query(
            "UPDATE Sinhvien SET name = ?, age = ?, major = ? WHERE id = ?",
            [name, age, major, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Sinhvien not found" });
        }
        res.json({ id, name, age, major });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//xóa sinh viên 
export const deleteSinhvien = async (req, res) => {
    try {
        const { id } = req.params;
        const db = await pool;
        const [result] = await db.query("DELETE FROM Sinhvien WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Sinhvien not found" });
        }
        res.json({ message: "Sinhvien deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};