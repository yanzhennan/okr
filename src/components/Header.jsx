import React from 'react';
import styles from './Header.module.css';

const Header = ({ title }) => {
  return (
    <div className={styles.header}>
      <div className={styles.headerLeft}>
        <h1 className={styles.pageTitle}>{title || '仪表盘'}</h1>
      </div>
      <div className={styles.headerRight}>
        <div className={styles.headerActions}>
          <button className={`${styles.btn} ${styles.btnSecondary}`}>
            筛选
          </button>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>
            新建
          </button>
        </div>
        <div className={styles.userInfo}>
          <span className={styles.userAvatar}>U</span>
          <span className={styles.userName}>用户</span>
        </div>
      </div>
    </div>
  );
};

export default Header;