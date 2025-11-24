import e from "express";
import { sachRepo } from "../repositories/sach.js";

export const getSach= async (req, res) => {
  try {
    const sach = await sachRepo.getUsers();
    res.json(sach);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Thêm sách
export const postSach = async (req, res) => {
    try {
        const { title, author, published_date, price } = req.body;
        const newSach = await sachRepo.postSach({
            title,
            author,
            published_date,
            price,
        });
        res.status(201).json(newSach);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }};
//Cập nhật sách
export const updateSach = async (req, res) => {
    try {
        const id = req.params.id;
        const { title, author, published_date, price } = req.body;
        const updatedSach = await sachRepo.updateSach(id, {
            title,
            author,
            published_date,

            price,
        });
        res.status(200).json(updatedSach);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }};
//Xoá sách
export const deleteSach = async (req, res) => {
    try { 
        const id = req.params.id;
        const deletedSach = await sachRepo.deleteSach(id);
        res.status(200).json(deletedSach);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};