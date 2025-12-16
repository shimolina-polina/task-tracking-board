import { useParams } from "react-router-dom";
import { boardApi } from "../api/board-api";
import { useQuery } from "@tanstack/react-query";

type ColumnId = 'backlog' | 'inprogress' | 'review' | 'testing' | 'production';

const columnList: { id: ColumnId; title: string }[] = [
    { id: 'backlog', title: 'Бэклог' },
    { id: 'inprogress', title: 'В работе' },
    { id: 'review', title: 'На ревью' },
    { id: 'testing', title: 'На тесте' },
    { id: 'production', title: 'На проде' },
];
    
export const useBoard = () => {
	const {id} = useParams();

    const { data } = useQuery({
		queryKey: ['board', id],
		queryFn: () => boardApi.getBoardById(id ?? ""),
		enabled: !!id
	})

    const onDragStart = (e: React.DragEvent, taskId: string) => {
        e.dataTransfer.setData('text/plain', taskId);
        e.dataTransfer.effectAllowed = 'move';
    };

    const onDrop = (e: React.DragEvent, columnId: ColumnId) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('text/plain');
        if (!taskId) return;
        console.log(columnId)
        // setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, column: columnId } : t)));
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };
    

    return {
        columnList,
        data,
        handlers: {
            onDragStart,
            onDrop,
            onDragOver
        }
    }
}