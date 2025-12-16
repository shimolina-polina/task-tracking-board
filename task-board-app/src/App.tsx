import Board from './entities/board/ui/board'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './pages/layout/layout';
import BoardsPage from './pages/boards-page/boards-page';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div style={{ height: '100vh', width: '100vw' }}>
          <Routes>
            <Route path="/" element={<Layout />} >
              <Route path="board/:id" element={<Board />} />
              <Route path="board" element={<Board />} />
              <Route index element={<BoardsPage />} />
            </Route>
            <Route path="*" element={<div>404 - Page Not Found</div>} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  )
}

export default App
