import Gallery from "./assets/gallery/Gallery"
import styles from "./app.module.scss"
import Header from "./assets/Header/Header"

function App() {
  
  return (
    <div className={styles.wrapper}>
      <Header lable="MY GALLERY"/>
      <Gallery/>
    </div>
  )
}

export default App
