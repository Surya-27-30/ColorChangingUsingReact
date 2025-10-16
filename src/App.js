import Header from './Header';
import In from './In';
import Square from './Square';
import {useState} from 'react';

function App() {
  const[colorValue, setColorValue] = useState('')
  const[hexValue, setHexValue] = useState('')
  const[isDarkText, setIsDarkText] = useState(true)


  return (
    <div className="App">
    <Header title = "Color Picker"/>

    <Square 
      colorValue = {colorValue}
      hexValue = {hexValue}
      isDarkText = {isDarkText}
    />

    <In 
      colorValue = {colorValue}
      setColorValue = {setColorValue}
      setHexValue = {setHexValue}
      isDarkText = {isDarkText}
      setIsDarkText = {setIsDarkText}
    />
    
    </div>

  );
}

export default App;
