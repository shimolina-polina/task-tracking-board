import { Outlet } from 'react-router-dom'
import { Header } from '../../widgets/header/ui/header'

export const Layout = () => {
    return (
        <div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
            <Header />
            <Outlet />
        </div>
    )
}