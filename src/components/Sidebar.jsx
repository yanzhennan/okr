import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const menuItems = [
    { id: 'dashboard', label: '仪表盘', icon: '📊' },
    { id: 'indicator-library', label: '指标库', icon: '📋' },
    { id: 'strategy', label: '战略板块', icon: '🎯' },
    { id: 'okr-distribution', label: 'OKR派发', icon: '📤' },
    { id: 'okr-alignment', label: 'OKR对齐', icon: '🔄' },
    { id: 'okr-approval', label: 'OKR审批与变更', icon: '✅' },
    { id: 'management-view', label: '管理视图', icon: '👁️' },
    { id: 'indicator-dashboard', label: '指标看板', icon: '📈' },
    { id: 'ai-reminder', label: 'AI提醒功能', icon: '🤖' },
    { id: 'ai-review', label: 'AI复盘文档', icon: '📄' }
  ];

  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h2>OKR管理系统</h2>
      </div>
      <div className={styles.sidebarMenu}>
        {menuItems.map((item) => (
          <div key={item.id} className={styles.menuItem}>
            <span className={styles.menuIcon}>{item.icon}</span>
            <span className={styles.menuLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;