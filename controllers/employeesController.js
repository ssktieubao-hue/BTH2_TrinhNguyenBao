import { EmployeesRepo } from "../repositories/employees.js";
// Lấy danh sách Employees
export const getEmployees = async (req, res) => {
  try {
    const employees = await EmployeesRepo.getEmployees();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Thêm Employee
export const postEmployees = async (req, res) => {
  try {
    const { full_name, position, hire_date, salary } = req.body;

    const newEmployee = await EmployeesRepo.postEmployees({
      full_name,
      position,
      hire_date,
      salary,
    });

    res.status(201).json(newEmployee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Cập nhật Employee
export const updateEmployees = async (req, res) => {
  try {
    const id = req.params.id;
    const { full_name, position, hire_date, salary } = req.body;

    const updatedEmployee = await EmployeesRepo.updateEmployees(id, {
      full_name,
      position,
      hire_date,
      salary,
    });

    res.status(200).json(updatedEmployee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Xoá Employee
export const deleteEmployees = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedEmployee = await EmployeesRepo.deleteEmployees(id);
    res.status(200).json(deletedEmployee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
