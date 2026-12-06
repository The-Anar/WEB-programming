"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "..", "data", "students.json");

async function readStudents() {
  try {
    const content = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(content);

    if (!Array.isArray(parsed)) {
      throw new Error("Student data file must contain a JSON array.");
    }

    return parsed;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeStudents(students) {
  const temporaryFile = `${DATA_FILE}.tmp`;
  await fs.writeFile(temporaryFile, JSON.stringify(students, null, 2) + "\n", "utf8");
  await fs.rename(temporaryFile, DATA_FILE);
}

async function getAllStudents() {
  return readStudents();
}

async function getStudentById(id) {
  const students = await readStudents();
  return students.find(student => student.id === id) || null;
}

async function addStudent(studentData) {
  const students = await readStudents();
  const nextId = students.reduce((max, student) => Math.max(max, student.id), 0) + 1;

  const newStudent = {
    id: nextId,
    name: studentData.name.trim(),
    major: studentData.major.trim(),
    year: studentData.year
  };

  students.push(newStudent);
  await writeStudents(students);
  return newStudent;
}

module.exports = { getAllStudents, getStudentById, addStudent };
