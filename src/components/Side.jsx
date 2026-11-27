import React from 'react'
import { Icon } from "@iconify/react";
import './side.css';
import { Link } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

//pages
import Notes from '../pages/Notes';
import Reminders from '../pages/Reminders';
import EditLabels from '../pages/EditLabels';
import Archive from '../pages/Archive';
import Trash from '../pages/Trash';


export default function Side({ isOpen }) {

  return (
    <div className="layout">

      {!isOpen && (
        <div className="side">

          <Link to="/" onClick={ isOpen }>
          <Icon id="ico" icon="boxicons:light-bulb" width="25" height="25" />
          </Link>

          <Link to="/reminders" onClick={ isOpen }>
          <Icon id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
          </Link>

          <Link to="/editLabels" onClick={ isOpen }>
          <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
          </Link>

          <Link to="/archive" onClick={ isOpen }>
          <Icon id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
          </Link>

          <Link to="/trash" onClick={ isOpen }>
          <Icon id="ico" icon="bi:trash" width="25" height="25" />
          </Link>
        </div>
      )}

      {isOpen && (
        <div className="side-open">
          <div  className="line">
            <Link to="/" onClick={() => setIsOpen(!isOpen)}>
            <Icon  id="ico" icon="boxicons:light-bulb" width="25" height="25" />
            <p  id="ico">Notes</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/reminders" onClick={() => setIsOpen(!isOpen)}>
            <Icon  id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
            <p  id="ico">Reminders</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/editLabels" onClick={() => setIsOpen(!isOpen)}>
            <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
            <p  id="ico">Edit labels</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/archive" onClick={() => setIsOpen(!isOpen)}>
            <Icon  id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
            <p  id="ico">Archive</p>
            </Link>
          </div>
          <div className="line">
            <Link  id="ico" to="/trash" onClick={() => setIsOpen(!isOpen)}>
            <Icon icon="bi:trash" width="25" height="25" />
            <p  id="ico">Trash</p>
            </Link>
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
         <div className='routes'>
          <Routes>
          <Route path="/" element={<Notes />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/editLabels" element={<EditLabels />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/trash" element={<Trash />} />
       </Routes>
       </div>
      </div>

    </div>
  )
}