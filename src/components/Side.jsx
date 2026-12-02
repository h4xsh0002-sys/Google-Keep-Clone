import React, { useState, useEffect } from 'react'
import { Icon } from "@iconify/react";
import './side.css';
import { Link, Routes, Route } from "react-router-dom";

//pages
import Notes from '../pages/Notes';
import Reminders from '../pages/Reminders';
import EditLabels from '../pages/EditLabels';
import Archive from '../pages/Archive';
import Trash from '../pages/Trash';

export default function Side({ isOpen }) {
  const [text, setText] = useState("");

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [trash, setTrash] = useState(() => {
    const saved = localStorage.getItem("trash");
    return saved ? JSON.parse(saved) : [];
  });

  const [archive, setArchive] = useState(() => {
    const saved = localStorage.getItem("archive");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("trash", JSON.stringify(trash));
  }, [trash]);

  useEffect(() => {
    localStorage.setItem("archive", JSON.stringify(archive));
  }, [archive]);

  const addNote = () => {
    if (text.trim() === "") return;
    const now = Date.now();
    setNotes([...notes, { id: now, text: text, createdAt: now, updatedAt: now }]);
    setText("");
  };

  const handleDelete = (id) => {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    setNotes(notes.filter((n) => n.id !== id));
    setTrash([...trash, { ...note, deletedAt: Date.now() }]);
  };

  const handleRestore = (id) => {
    const note = trash.find((n) => n.id === id);
    if (!note) return;
    const { deletedAt, ...restored } = note;
    setTrash(trash.filter((n) => n.id !== id));
    setNotes([...notes, restored]);
  };

  const handleDeleteForever = (id) => {
    setTrash(trash.filter((n) => n.id !== id));
  };
  const handleArchive = (id) => {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    setNotes(notes.filter((n) => n.id !== id));
    setArchive([...archive, { ...note, archivedAt: Date.now() }]);
  };
  
  const onUnarchive = (id) => {
    const note = archive.find((n) => n.id === id);
    if (!note) return;
    const { archivedAt, ...restored } = note;
  setArchive(archive.filter((n) => n.id !== id));
  setNotes([...notes, restored]);
  }
  const handleEdit = (id, newText) => {
  if (newText.trim() === "") return;
  setNotes(
    notes.map((n) =>
      n.id === id ? { ...n, text: newText, updatedAt: Date.now() } : n
    )
  );
};
  return (
    <div className="layout">

      {!isOpen && (
        <div className="side">
          <Link to="/">
            <Icon id="ico" icon="boxicons:light-bulb" width="25" height="25" />
          </Link>
          <Link to="/reminders">
            <Icon id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
          </Link>
          <Link to="/editLabels">
            <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
          </Link>
          <Link to="/archive">
            <Icon id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
          </Link>
          <Link to="/trash">
            <Icon id="ico" icon="bi:trash" width="25" height="25" />
          </Link>
        </div>
      )}

      {isOpen && (
        <div className="side-open">
          <div className="line">
            <Link to="/">
              <Icon id="ico" icon="boxicons:light-bulb" width="25" height="25" />
              <p id="ico">Notes</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/reminders">
              <Icon id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
              <p id="ico">Reminders</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/editLabels">
              <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
              <p id="ico">Edit labels</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/archive">
              <Icon id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
              <p id="ico">Archive</p>
            </Link>
          </div>
          <div className="line">
            <Link id="ico" to="/trash">
              <Icon icon="bi:trash" width="25" height="25" />
              <p id="ico">Trash</p>
            </Link>
          </div>
        </div>
      )}

      <div className="main">
        <div className="no">
          <div id="note">
            <input
              id="inp"
              type="text"
              placeholder="Take a note..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addNote()}
            />
            <Icon className="ic" icon="mdi:checkbox-outline" width="25" height="25" />
            <Icon className="ic" icon="boxicons:pencil-draw-filled" width="25" height="25" />
            <Icon className="ic" icon="lineicons:gallery" width="25" height="25" />
          </div>
        </div>

        <div className="routes">
          <Routes>
            <Route
              path="/"
              element={
              <Notes 
              notes={notes} 
              onDelete={handleDelete}
               onArchive={handleArchive}
               onEdit= {handleEdit}
                />}
            />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/editLabels" element={<EditLabels />} />
            <Route
             path="/archive" 
             element={
             <Archive
              archive={archive}
               onArchive={handleArchive}  
             onUnarchive= {onUnarchive}
             />
             }
             />
            <Route
              path="/trash"
              element={
                <Trash
                  trash={trash}
                  onRestore={handleRestore}
                  onDeleteForever={handleDeleteForever}
                />
              }
            />
          </Routes>
        </div>
      </div>

    </div>
  )
}