import styles from "./card.module.scss"

const Card = ({url})=> {
    return (
        <div className={styles.card}>
            <img src={url}/>
        </div>
    )
};

export default Card;