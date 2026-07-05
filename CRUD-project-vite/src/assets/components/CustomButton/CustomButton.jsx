import styles from "./customButton.module.scss";

const CustomButton = ({ lable, style = "add" , onClick}) => {
  return (
    <button
      className={style === "delete" ? styles.deleteButton : styles.addButton}
      onClick={onClick}
    >
      {lable}
    </button>
  );
};

export default CustomButton;
