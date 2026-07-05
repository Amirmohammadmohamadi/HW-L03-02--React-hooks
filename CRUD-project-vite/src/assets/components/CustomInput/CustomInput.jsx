import styles from "./customInput.module.scss"

const CustomInput = ({ lable ,type="text" ,value ,onChange}) => {
  return (
    <div className={styles.wrapper}>
      <label className={styles.lable}>{lable}</label>
      <input type={type} className={styles.input} value={value} onChange={onChange}/>
    </div>
  );
};

export default CustomInput;
