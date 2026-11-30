import React from 'react'
import { Icon } from "@iconify/react";
import './pages.css';

export default function Trash() {
  return (
    <div className="trash">
  <div id="para">
    <span>Notes in Trash are deleted after 7 days.</span>
  </div>

  <div className="trsh">
    <div id="tr">
    <Icon id="trash-icon" icon="bi:trash" />
    <p>No notes in Trash</p>
    </div>
  </div>
</div>
  )

  return (
    <div className="cards">
      {notes.map((note) => (
        <NoteCard key={note.id} text={note.text} />
      ))}
    </div>
  )
}
