
const express = require('express');
const router = express.Router();

const {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

// Tüm görevleri listele
router.get('/', getAllTasks);

// Yeni görev oluştur
router.post('/', createTask);

// ID ile görev detayını getir
router.get('/:id', getTaskById);

// Görevi güncelle
router.put('/:id', updateTask);

// Görevi sil
router.delete('/:id', deleteTask);

module.exports = router;
