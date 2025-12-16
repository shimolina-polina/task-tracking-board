import { useQuery } from "@tanstack/react-query"
import { boardApi } from "../../entities/board/model/api/board-api"
import { Link } from "react-router-dom"

export default function BoardsPage() {
    const { data } = useQuery({
        queryKey: ['boards-list'],
        queryFn: boardApi.getBoards
    })

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ marginBottom: '20px', color: '#333', fontSize: '1.2rem' }}>Мои доски</h1>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {data?.map((board) => (
                    <li key={board.id} style={{ 
                        marginBottom: '10px', 
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        transition: 'all 0.2s ease'
                    }}>
                        <Link 
                            to={`/board/${board.id}`}
                            style={{
                                display: 'block',
                                padding: '16px 20px',
                                textDecoration: 'none',
                                color: 'inherit'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#f8f9fa'
                                e.currentTarget.style.borderColor = '#007bff'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent'
                                e.currentTarget.style.borderColor = '#e0e0e0'
                            }}
                        >
                            <div style={{ 
                                fontSize: '16px', 
                                fontWeight: '500',
                                marginBottom: '4px'
                            }}>
                                {board.title}
                            </div>
                            {board.description && (
                                <div style={{ 
                                    fontSize: '14px', 
                                    color: '#666',
                                    marginBottom: '4px'
                                }}>
                                    {board.description}
                                </div>
                            )}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}