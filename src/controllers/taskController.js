
let tasks = [];

// Tüm görevleri listele
const getAllTasks = (req, res) => {
    res.status(200).json(tasks);
};

// Yeni görev oluştur
const createTask = (req, res) => {
    const { title, description, priority, assignee, status } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: "Görev başlığı zorunludur."
        });
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        description: description || "",
        priority: priority || "Orta",
        assignee: assignee || "",
        status: status || "Beklemede",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// ID ile görev detayını getir
const getTaskById = (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    res.status(200).json(task);
};

// Görevi güncelle
const updateTask = (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    const { title, description, priority, assignee, status } = req.body;

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Görev başlığı boş olamaz."
            });
        }
        task.title = title.trim();
    }

    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (assignee !== undefined) task.assignee = assignee;
    if (status !== undefined) task.status = status;

    task.updatedAt = new Date().toISOString();

    res.status(200).json(task);
};

// Görevi sil
const deleteTask = (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === Number(req.params.id));

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Görev bulunamadı."
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: "Görev başarıyla silindi.",
        task: deletedTask[0]
    });
};

// Fonksiyonları dışa aktar
module.exports = {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
};
