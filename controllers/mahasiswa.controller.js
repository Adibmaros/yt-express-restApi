const prisma = require("../prisma/index");

exports.addMahasiswa = async (req, res) => {
  const { name, nim } = req.body;

  try {
    const user = await prisma.mahasiswa.create({
      data: {
        name,
        nim,
      },
    });

    res.status(201).json({ message: "Mahasiswa added successfully", user });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

exports.getAllMahasiswa = async (req, res) => {
  try {
    const users = await prisma.mahasiswa.findMany();
    res.status(200).json(users);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

exports.getMahasiswaById = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await prisma.mahasiswa.findUnique({
      where: { id: Number(id) },
    });
    res.status(200).json(user);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

exports.updateMahasiswa = async (req, res) => {
  const { id } = req.params;
  const { name, nim } = req.body;

  try {
    const user = await prisma.mahasiswa.update({
      where: { id: Number(id) },
      data: { name, nim },
    });
    res.status(200).json({ message: "Mahasiswa updated successfully", user });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

exports.deleteMahasiswa = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.mahasiswa.delete({
      where: { id: Number(id) },
    });
    res.status(200).json({ message: "Mahasiswa deleted successfully" });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};
