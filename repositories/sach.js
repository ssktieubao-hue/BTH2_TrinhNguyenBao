
import { pool } from "../services/mysql.js";

export const sachRepo = {
    getUsers: async () => {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Sach");
        return rows;
    },
    postSach: async (data) => {
        const db = await pool;
        const { title, author, published_date, price } = data;
        const sql = `
            INSERT INTO Sach (title, author, published_date, price)
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await db.query(sql, [
            title, author, published_date, price
        ]);
        return { sach_id: result.insertId, ...data };
    },

    // Cập nhật sách
    putSach: async (id, data) => {
        const db = await pool;
        const { title, author, published_date, price } = data; 
        const sql = `
            UPDATE Sach
            SET title = ?, author = ?, published_date = ?, price = ?    
            WHERE sach_id = ?
        `;
        await db.query(sql, [
            title, author, published_date, price, id
        ]);
        return { sach_id: id, ...data };
    },
    // Xoá sách
    deleteSach: async (id) => {
        const db = await pool;
        const sql = "DELETE FROM Sach WHERE sach_id = ?";
        await db.query(sql, [id]);
        return { message: "Deleted successfully", id };
    }


};


