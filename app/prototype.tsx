"use client";

import React, { useState } from "react";

export default function Prototype() {
  const [reminders, setReminders] = useState([]);
  const [text, setText] = useState("");

  function addReminder() {
    if (text.trim() === "") return;

    const newReminder = {
      id: Date.now(),
      title: text
    };

    setReminders([...reminders, newReminder]);
    setText("");
  }

  function deleteReminder(id) {
    setReminders(reminders.filter((r) => r.id !== id));
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Reminder App</h1>
      <p>Application simple de rappels</p>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Write a reminder..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px"
          }}
        />

        <button
          onClick={addReminder}
          style={{
            padding: "10px 15px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: "30px" }}>
        {reminders.map((reminder) => (
          <li
            key={reminder.id}
            style={{
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              width: "300px"
            }}
          >
            {reminder.title}

            <button
              onClick={() => deleteReminder(reminder.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}