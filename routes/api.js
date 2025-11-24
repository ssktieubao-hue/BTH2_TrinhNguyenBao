import express from "express";
//users
import { getUsers } from "../controllers/userController.js";
//employees
import { getEmployees } from "../controllers/employeesController.js";
import { postEmployees } from "../controllers/employeesController.js";
import { updateEmployees } from "../controllers/employeesController.js";
import { deleteEmployees } from "../controllers/employeesController.js";
//sach
import { getSach } from "../controllers/sachController.js";
import { postSach } from "../controllers/sachController.js";
import { updateSach } from "../controllers/sachController.js";
import { deleteSach } from "../controllers/sachController.js";
//sinhvien
import { getSinhviens } from "../controllers/sinhvienController.js";
import { postSinhvien } from "../controllers/sinhvienController.js";
import { updateSinhvien } from "../controllers/sinhvienController.js";
import { deleteSinhvien } from "../controllers/sinhvienController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------users---------------------------
// Route: GET /api/users
router.get("/users/", getUsers);
// -----------------------employees---------------------------
router.get("/employees/", getEmployees);
router.post("/employees", postEmployees);
router.put("/employees/:id", updateEmployees);
router.delete("/employees/:id", deleteEmployees);
// -----------------------sach---------------------------
router.get("/sach/", getSach);
router.post("/sach", postSach);
router.put("/sach/:id", updateSach);
router.delete("/sach/:id", deleteSach);
// -----------------------sinhvien---------------------------
router.get("/sinhviens/", getSinhviens);
router.post("/sinhviens", postSinhvien);
router.put("/sinhviens/:id", updateSinhvien);
router.delete("/sinhviens/:id", deleteSinhvien);

export default router;
