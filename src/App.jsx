import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonContainer from "./components/Buttoncontainer";
import { useState } from "react";

function App() {
  const [currentval, setval] = useState("");

  const onclick = (buttonText) => {
    if (buttonText === "C") {
      setval("");
    } else if (buttonText === "=") {
      const result = eval(currentval);
      setval(result);
    } else {
      const newdisplayval = currentval + buttonText;
      setval(newdisplayval);
    }
  };

  return (
    <div className={styles.container}>
      <Display displayval={currentval} />
      <ButtonContainer onclickbutton={onclick} />
    </div>
  );
}

export default App;
