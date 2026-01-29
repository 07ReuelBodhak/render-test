const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true,
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];

app.get("/", (req, res) => {
  res.send("<h1>hello world</h1>");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.get("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const note = notes.find((note) => note.id === id);
  if (note) {
    res.json(note);
  } else {
    res.status(404).json({ message: "Error" });
  }
});

app.delete("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const note = notes.find((note) => note.id === id);
  if (note) {
    notes = notes.filter((note) => note.id !== id);
    res.status(204).json({ message: `${note} deleted successfully` });
  } else {
    res.status(404).json({ message: "Error" });
  }
});

app.post("/api/notes/add", (req, res) => {
  console.log(req.body);
  const { content, important } = req.body;
  if (content === null || important == null) {
    return res.status(501).json({ message: "missing content" });
  }
  const note = {
    id: notes.length + 1,
    content: content,
    important: important,
  };
  notes = notes.concat(note);
  res.json(note);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
