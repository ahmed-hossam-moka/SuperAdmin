import React from 'react'
import "./Input.css"
function Input(props) {
    return (
        <div>
            <input {...props} className='form-input'/>
        </div>
    )
}

export default Input
