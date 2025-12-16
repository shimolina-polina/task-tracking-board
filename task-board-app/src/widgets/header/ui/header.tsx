import { Link, NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { useRef, useState } from 'react';
import { AddTaskDialog } from '../../add-task-dialog/ui/add-task-dialog';

export const Header = () => {
    const [openCreateTask, setOpenCreateTask] = useState(false);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    return (
        <header style={headerStyles.container}>
            <nav style={headerStyles.nav}>
                <NavLink to="/"><h1 style={headerStyles.title}>Task Board</h1></NavLink>
                <div style={headerStyles.buttonGroup}>
                    <SecondaryButton to="/">
                        Мои доски
                    </SecondaryButton>
                    <PrimaryButton onClick={() => setOpenCreateTask(true)} ref={buttonRef}>
                        Создать задачу
                    </PrimaryButton>
                </div>
            </nav>
            <AddTaskDialog open={openCreateTask} ref={buttonRef} handleClose={() => setOpenCreateTask(false)} />
        </header>
    )
}

const headerStyles = {
    container: {
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        padding: '0 24px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
    } as React.CSSProperties,
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    } as React.CSSProperties,
    title: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#1f2937',
        margin: 0,
        letterSpacing: '-0.5px',
    } as React.CSSProperties,
    buttonGroup: {
        display: 'flex',
        gap: '12px',
    } as React.CSSProperties,
}

const PrimaryButton = styled('button')({
    padding: '8px 16px',
    backgroundColor: '#3b82f6',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
    '&:hover': {
        opacity: 0.8
    }
})

const SecondaryButton = styled(Link)({
    padding: '8px 16px',
    backgroundColor: '#f3f4f6',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
    '&:hover': {
        opacity: 0.8
    }
})