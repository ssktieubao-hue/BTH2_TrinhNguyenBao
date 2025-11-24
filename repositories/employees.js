import { pool } from "../services/mysql.js";

export const EmployeesRepo = {
    // Lấy danh sách nhân viên
    getEmployees: async () => {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Employees");
        return rows;
    },

    // Thêm nhân viên
    postEmployees: async (data) => {
        const db = await pool;
        const { full_name, position, hire_date, salary } = data;

        const sql = `
            INSERT INTO Employees (full_name, position, hire_date, salary)
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await db.query(sql, [
            full_name, position, hire_date, salary
        ]);

        return { employee_id: result.insertId, ...data };
    },

    // Cập nhật nhân viên
    updateEmployees: async (id, data) => {
        const db = await pool;
        const { full_name, position, hire_date, salary } = data;

        const sql = `
            UPDATE Employees
            SET full_name = ?, position = ?, hire_date = ?, salary = ?
            WHERE employee_id = ?
        `;
        await db.query(sql, [
            full_name, position, hire_date, salary, id
        ]);

        return { employee_id: id, ...data };
    },

    // Xoá nhân viên
    deleteEmployees: async (id) => {
        const db = await pool;
        const sql = "DELETE FROM Employees WHERE employee_id = ?";
        await db.query(sql, [id]);
        return { message: "Deleted successfully", id };
    }
};
