import styles from "./app.module.scss"
import ListCard from "./assets/components/ListCard/ListCard"

function App() {

  return (
    <div className={styles.mainWrapper}>
      <ListCard/>
    </div>
  )
}

export default App
