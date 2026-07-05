import styles from "./header.module.scss"

const Header = ({lable})=> {
    return (
        <div className={styles.wrapper}>
            <h1>{lable}</h1>
        </div>
    );
};

export default Header;