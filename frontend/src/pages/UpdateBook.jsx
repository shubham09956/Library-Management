import React, { useState, useEffect } from "react";
import api from "../api/api";

const UpdateBook = () => {
  const [type, setType] = useState("book"); // default book
  const [form, setForm] = useState({
    id: "",
    title: "",
    author: "",
    category: "",
    publisher: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchBook = async () => {
    if (!form.id) {
      setError("Book ID is required to fetch details.");
      return;
    }
    setError("");

    try {
      const res = await api.get(`/books/${form.id}`);
      setForm(res.data);
    } catch (err) {
      setError("Book not found.");
    }
  };

  const handleSubmit = async () => {
    if (!form.id || !form.title || !form.author || !form.category) {
      setError("All fields are mandatory.");
      return;
    }

    setError("");

    try {
      await api.put(`/books/${form.id}`, { ...form, type });
      alert("Book updated successfully.");
    } catch (err) {
      setError("Failed to update book.");
    }
  };

  return (
    <div>
      <h2>Update Book</h2>

      <div>
        <label>
          <input
            type="radio"
            checked={type === "book"}
            onChange={() => setType("book")}
          />
          Book
        </label>
        <label>
          <input
            type="radio"
            checked={type === "movie"}
            onChange={() => setType("movie")}
          />
          Movie
        </label>
      </div>

      <input
        type="text"
        name="id"
        placeholder="Enter Book ID"
        value={form.id}
        onChange={handleChange}
      />
      <button onClick={fetchBook}>Fetch</button>

      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
      />
      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />
      <input
        type="text"
        name="publisher"
        placeholder="Publisher"
        value={form.publisher}
        onChange={handleChange}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleSubmit}>Update</button>
    </div>
  );
};

export default UpdateBook;
