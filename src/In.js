import React from 'react'
import colorNames from 'colornames'
const In = ({colorValue, setColorValue, setHexValue, isDarkText, setIsDarkText}) => {
  return (
    <form>
      <label>Add Color Name</label>
      <input 
        type='text'
        placeholder='Enter Color Name'
        autoFocus
        required
        value={colorValue}
        onChange={(e) => {
          setColorValue(e.target.value)
          setHexValue(colorNames(e.target.value))
          }
        }
      />
      <br/>
      <br />
      <button
        type='button'
        onClick={() => setIsDarkText(!isDarkText)}
      >Toggle Text Color
      </button>



    </form>
  )
}

export default In