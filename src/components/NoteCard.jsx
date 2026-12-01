import { Icon } from "@iconify/react";
import "./noteCard.css";

function NoteCard({ id, text, createdAt, onDelete, onRestore, onDeleteForever, isArchive, onArchive, archivedAt  }) {
  return (
    <div className="card">
      <p>{text}</p>

      {createdAt && (
        <small className="card-date">
          {new Date(createdAt).toLocaleString()}
        </small>
      )}

      <div className="card-actions">
        {!isArchive && (
           <Icon
           className="card-icon"
            icon="boxicons:archive-arrow-down" width="20" 
           height="20" 
           title="Archive"
           onClick={() => onArchive(id)}
           />
        )
        }
        {isArchive && (
           <Icon
           className="card-icon"
            icon="ic:outline-unarchive" 
            width="20" 
           height="20" 
           title="unarchive"
           onClick={() => onArchive(id)}
           />
        )
        }
        {onDelete && (
          <Icon
            className="card-icon"
            icon="bi:trash"
            width="20"
            height="20"
            title="Delete"
            onClick={() => onDelete(id)}
          />
        )}

        {onRestore && (
          <Icon
            className="card-icon"
            icon="mdi:delete-restore"
            width="22"
            height="22"
            title="Restore"
            onClick={() => onRestore(id)}
          />
        )}

        {onDeleteForever && (
          <Icon
            className="card-icon"
            icon="mdi:delete-forever"
            width="22"
            height="22"
            title="Delete forever"
            onClick={() => onDeleteForever(id)}
          />
        )}
      </div>
    </div>
  );
}

export default NoteCard;