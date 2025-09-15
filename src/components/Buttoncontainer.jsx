import styles from "./Buttoncontainer.module.css";
const ButtonContainer = ({ onclickbutton }) => {
  const buttonvalue = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "9",
    "0",
    ".",
    "=",
  ];
  return (
    <div className={styles.buttonContainer}>
      {buttonvalue.map((buttonname) => (
        <button
          className={styles.button}
          onClick={() => onclickbutton(buttonname)}
        >
          {buttonname}
        </button>
      ))}
    </div>
  );
};

export default ButtonContainer;
