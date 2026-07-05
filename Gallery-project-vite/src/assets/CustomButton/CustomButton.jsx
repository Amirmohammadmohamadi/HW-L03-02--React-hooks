import styles from "./customButton.module.scss"

const CustomButton = ({lable , onClick}) => {
    return (
        <button className={styles.button} onClick={onClick}>{lable}</button>
    )
};

export default CustomButton;