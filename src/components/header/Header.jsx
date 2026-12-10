import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div>
      <h2 className={`${styles.header} ${styles.h2}`}>Hey, I am Header.</h2>
        <button className={styles.btn}>Submit</button>
    </div>
  )
}

export default Header
