import styles from "./ButtonsContainer.module.css";
const ButtonsContainer = ({ onButtonClick }) => {
  const buttonNames = [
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
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className={styles.buttonsContainer}>
      {buttonNames.map((buttonName, index) => {
        // Assign extra style class based on button type
        let extraClass = "";

        if (["+", "-", "*", "/"].includes(buttonName)) {
          extraClass = styles.operator;
        } else if (buttonName === "=") {
          extraClass = styles.equals;
        } else if (buttonName === "C") {
          extraClass = styles.clear;
        }

        return (
          <button
            key={index}
            className={`${styles.button} ${extraClass}`}
            onClick={() => onButtonClick(buttonName)}
          >
            {buttonName}
          </button>
        );
      })}
    </div>
  );
};

export default ButtonsContainer;
