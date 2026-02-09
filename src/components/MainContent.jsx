import React from 'react';
import styles from './MainContent.module.css';

const MainContent = ({ children }) => {
  return (
    <div className={styles.mainContent}>
      {children || (
        <div className={styles.dashboard}>
          <div className={styles.dashboardCards}>
            <div className={styles.card}>
              <h3>OKR完成率</h3>
              <div className={styles.cardValue}>85%</div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '85%' }}></div>
              </div>
            </div>
            <div className={styles.card}>
              <h3>战略目标</h3>
              <div className={styles.cardValue}>12</div>
              <div className={styles.cardDesc}>个战略目标</div>
            </div>
            <div className={styles.card}>
              <h3>待审批</h3>
              <div className={styles.cardValue}>3</div>
              <div className={styles.cardDesc}>个待审批项</div>
            </div>
            <div className={styles.card}>
              <h3>指标数量</h3>
              <div className={styles.cardValue}>45</div>
              <div className={styles.cardDesc}>个关键指标</div>
            </div>
          </div>
          <div className={styles.dashboardSection}>
            <h2>最近活动</h2>
            <div className={styles.activityList}>
              <div className={styles.activityItem}>
                <span className={styles.activityTime}>2小时前</span>
                <span className={styles.activityContent}>张三更新了OKR目标</span>
              </div>
              <div className={styles.activityItem}>
                <span className={styles.activityTime}>4小时前</span>
                <span className={styles.activityContent}>李四提交了审批</span>
              </div>
              <div className={styles.activityItem}>
                <span className={styles.activityTime}>昨天</span>
                <span className={styles.activityContent}>王五创建了新指标</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainContent;