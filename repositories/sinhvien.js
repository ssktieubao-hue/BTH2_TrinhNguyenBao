import { pool } from "../services/mysql.js";
export const sinhvienRepo = {
    getSinhviens: async () => {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Sinhvien");
        return rows;
    },
    //thêm sinh viên
    postSinhvien: async (name, age, major) => {
        const db = await pool;
        const [result] = await db.query(
            "INSERT INTO Sinhvien (name, age, major) VALUES (?, ?, ?)",
            [name, age, major]
        );
        return { id: result.insertId, name, age, major };
    },
    //cập nhật sinh viên
    updateSinhvien: async (id, name, age, major) => {
        const db = await pool;
        const [result] = await db.query(
            "UPDATE Sinhvien SET name = ?, age = ?, major = ? WHERE id = ?",
            [name, age, major, id]
        );
        return result.affectedRows;
    },
    //xóa sinh viên 
    deleteSinhvien: async (id) => {
        const db = await pool;
        const [result] = await db.query("DELETE FROM Sinhvien WHERE id = ?", [id]);
        return result.affectedRows;
    }
};