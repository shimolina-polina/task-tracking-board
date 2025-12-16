import React from 'react';

export type TaskCardProps = {
  title: string;
  assignee?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
};

const priorityColor = (p: TaskCardProps['priority']) => {
  switch (p) {
    case 'high':
      return '#ff6b6b';
    case 'medium':
      return '#ffd66b';
    case 'low':
    default:
      return '#8be78b';
  }
};

export const TaskCard: React.FC<TaskCardProps> = ({ title, assignee, priority = 'low', tags = [] }: TaskCardProps) => {
  const container: React.CSSProperties = {
    borderRadius: 8,
    padding: 12,
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
    background: '#fff',
    border: '1px solid #eee',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    minWidth: 220,
  };

  const header: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 600,
    color: '#111',
    margin: 0,
  };

  const metaStyle: React.CSSProperties = {
    fontSize: 12,
    color: '#555',
  };

  const tagStyle = (bg: string): React.CSSProperties => ({
    background: bg,
    color: '#1b1b1b',
    padding: '2px 8px',
    borderRadius: 999,
    fontSize: 12,
    // marginRight: 6,
  });

  return (
    <div style={container} role="article" aria-label={`task-${title}`}>
      <div style={header}>
        <h1 style={titleStyle}>{title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: priorityColor(priority) }} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={metaStyle}>{assignee ? `Assignee: ${assignee}` : 'Unassigned'}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
          {tags.slice(0, 3).map((t) => (
            <span key={t} style={tagStyle('#f1f3f5')}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
