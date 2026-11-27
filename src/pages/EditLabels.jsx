import React from 'react'
import { Icon } from "@iconify/react";
import './pages.css';

export default function EditLabels() {
  return (
    <div class="form">
      <form>
        <p id="ed">Edit labels</p>
        <div class="im">
         <Icon id="fif" icon="akar-icons:plus" />
        <Icon id="fif" icon="akar-icons:cross" />
        <input id="ip" type="text" placeholder='Create new label' />
        <Icon id="fif" icon="charm:tick" />
        </div>
        <div className="btun">
        <button id="btn" type="submit">Done</button>
        </div>
      </form>
    </div>
  )
}
