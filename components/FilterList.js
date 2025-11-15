import React, { useState } from "react";
import { Container, Form, Card } from "react-bootstrap";

export default function FilterList() {
  const notes = [
    { id: 1, title: "Buy groceries" },
    { id: 2, title: "Meeting with professor" },
    { id: 3, title: "Study React notes" },
    { id: 4, title: "Complete homework" },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="mt-4">
      <h2>Note Search</h2>
      <Form.Control
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-3"
      />

      {filteredNotes.length === 0 ? (
        <p>No matching notes found.</p>
      ) : (
        filteredNotes.map((note) => (
          <Card key={note.id} className="mb-2">
            <Card.Body>{note.title}</Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
}
