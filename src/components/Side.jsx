import React from 'react'
import { Icon } from "@iconify/react";
import './side.css';

export default function Side({ isOpen }) {
  return (
    <div className="layout">

      {!isOpen && (
        <div className="side">
          <Icon icon="boxicons:light-bulb" width="25" height="25" />
          <Icon icon="ant-design:bell-twotone" width="25" height="25" />
          <Icon icon="boxicons:pencil" width="25" height="25" />
          <Icon icon="boxicons:archive-arrow-down" width="25" height="25" />
          <Icon icon="bi:trash" width="25" height="25" />
        </div>
      )}

      {isOpen && (
        <div className="side-open">
          <div className="line">
            <Icon icon="boxicons:light-bulb" width="25" height="25" />
            <p>Notes</p>
          </div>
          <div className="line">
            <Icon icon="ant-design:bell-twotone" width="25" height="25" />
            <p>Reminders</p>
          </div>
          <div className="line">
            <Icon icon="boxicons:pencil" width="25" height="25" />
            <p>Edit labels</p>
          </div>
          <div className="line">
            <Icon icon="boxicons:archive-arrow-down" width="25" height="25" />
            <p>Archive</p>
          </div>
          <div className="line">
            <Icon icon="bi:trash" width="25" height="25" />
            <p>Trash</p>
          </div>
        </div>
      )}

      <div className="main">
        <div className="no">
          <div id="note">
            <input id="inp" type="text" placeholder="Take a note..." />
            <Icon className="ic" icon="mdi:checkbox-outline" width="25" height="25" />
            <Icon className="ic" icon="boxicons:pencil-draw-filled" width="25" height="25" />
            <Icon className="ic" icon="lineicons:gallery" width="25" height="25" />
          </div>
        </div>
      </div>

    </div>
  )
}