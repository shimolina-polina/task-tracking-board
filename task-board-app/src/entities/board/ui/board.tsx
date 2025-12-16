import React from 'react';
import { TaskCard } from '../../task/ui';
import { useBoard } from '../model/useBoard/useBoard';

export const Board: React.FC = () => {

	const { columnList, data, handlers } = useBoard();

	return (
		<>
			<h1 style={{fontSize: '1.2rem', fontWeight: '500', marginLeft: 12}}>{data?.title}</h1>
			<div style={boardStyle}>
				
				{columnList.map((col) => (
					<div
						key={col.id}
						style={columnStyle}
						onDrop={(e) => handlers.onDrop(e, col.id)}
						onDragOver={handlers.onDragOver}
						aria-label={`column-${col.id}`}
					>
						<div style={columnHeader}>{col.title}</div>

						<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
							{data?.tasks.filter((t) => t.status === col.id).map((t) => (
								<div key={t.id} draggable onDragStart={(e) => handlers.onDragStart(e, t.id)}>
									<TaskCard title={t.title} assignee={t.assignee} priority={t.priority} tags={t.tags.map(item => item.label)} />
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</>
	);
};

const boardStyle: React.CSSProperties = {
	display: 'flex',
	gap: 12,
	padding: 12,
	alignItems: 'flex-start',
	overflowX: 'auto',
	flex: 1,
	boxSizing: 'border-box'
};

const columnStyle: React.CSSProperties = {
	background: '#f6f7f9',
	padding: 8,
	borderRadius: 8,
	minWidth: 260,
	height: '100%',
	boxSizing: 'border-box',
	display: 'flex',
	flexDirection: 'column',
	gap: 8,
	flex: 1
};

const columnHeader: React.CSSProperties = {
	fontWeight: 700,
	fontSize: 14,
	marginBottom: 4,
};

export default Board;
