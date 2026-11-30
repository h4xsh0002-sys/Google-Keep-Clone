import { Icon } from "@iconify/react";
import "./noteCard.css";

function NoteCard({ id, text, onDelete }) {
  return (
    <div className="card">
      <p>{text}</p>

      <div className="card-actions">
        <Icon
          className="card-icon"
          icon="bi:trash"
          width="20"
          height="20"
          onClick={() => onDelete(id)}
        />
      </div>
    </div>
  );
}

export default NoteCard;