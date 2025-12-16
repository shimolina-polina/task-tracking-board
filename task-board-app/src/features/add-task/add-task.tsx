import React, { useState } from 'react'
import { Autocomplete, type AutocompleteOption } from '../../shared/autocomplete';

const tagOptions: AutocompleteOption[] = [
{ id: 1, label: 'frontend', value: 'frontend' },
{ id: 2, label: 'backend', value: 'backend' },
{ id: 3, label: 'ДД', value: 'dd' },
{ id: 4, label: 'КД', value: 'kd' },
{ id: 5, label: 'analysis', value: 'analysis' },
];


export const AddTask = ({handleClose}: {handleClose: () => void}) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [tags, setTags] = useState<AutocompleteOption[]>([])
    const [priority, setPriority] = useState('medium')
    const [deadline, setDeadline] = useState('')
    const [error, setError] = useState('')
    const [selectedTag, setSelectedTag] = useState<AutocompleteOption | string>("");

    const handleCategorySelect = (category: AutocompleteOption | string | null) => {
        setSelectedTag(category ?? "");
        console.log('Selected category:', category);
    };


    const addTag = () => {
        const v = selectedTag
        if (typeof v == 'string') {
            if (!v.trim) return
            const newTag: AutocompleteOption = {id: Math.max(...tagOptions.map(item => item.id)) + 1, label: v.trim(), value: v.trim()}
            tagOptions.push(newTag)
            if (!tags.includes(newTag)) setTags(prev => [...prev, newTag])
        } else {
            if (!v) return
            if (!tags.includes(v)) setTags(prev => [...prev, v])
        }
        setSelectedTag("")
    }

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault()
        if (!title.trim()) {
            setError('Введите название задачи')
            return
        }
        setError('')
        const payload = { title, description, tags: tags, priority, deadline }
        console.log('Создать задачу:', payload)
        setTitle('')
        setDescription('')
        setPriority('medium')
        setDeadline('')
    }

    return (
        <form style={styles.form} onSubmit={handleSubmit}>
            <div style={styles.row}>
                <label style={styles.label}>Название</label>
                <input
                    style={styles.input}
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Краткое название"
                />
            </div>

            <div style={styles.row}>
                <label style={styles.label}>Описание</label>
                <textarea
                    style={{ ...styles.input, height: 80, resize: 'vertical' }}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Дополнительные детали (необязательно)"
                />
            </div>

            <div style={styles.rowInline}>
                <div style={{ flex: 1 }}>
                    <label style={styles.label}>Теги</label>
                    
                    <div style={styles.newTagRow}>
                        <Autocomplete
                            options={tagOptions}
                            onSelect={handleCategorySelect}
                            allowCustom={true}
                            placeholder="Выберите категорию или введите свою..."
                            showCustomHint={false}
                        />
                        <button type="button" style={styles.smallBtn} onClick={addTag}>Добавить</button>
                    </div>
                    <div style={styles.tagList}>
                        {tags.map(t => (
                            <button
                                onClick={() => setTags(prev => prev.filter(item => item.id !== t.id))}
                                key={t.id}
                                style={styles.tag}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ width: 200, marginLeft: 16 }}>
                    <label style={styles.label}>Приоритет</label>
                    <select style={styles.select} value={priority} onChange={e => setPriority(e.target.value)}>
                        <option value="low">Низкий</option>
                        <option value="medium">Средний</option>
                        <option value="high">Высокий</option>
                    </select>

                    <label style={{ ...styles.label, marginTop: 12 }}>Дедлайн</label>
                    <input style={styles.input} type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
                </div>
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <div style={styles.actions}>
                <button type="button" style={styles.ghostBtn} onClick={() => { setTitle(''); setDescription(''); setPriority('medium'); setDeadline(''); handleClose(); }}>
                    Отмена
                </button>
                <button type="submit" style={styles.primaryBtn}>Создать задачу</button>
            </div>
        </form>
    )
}

const styles = {
    form: {
        background: '#fff',
        border: '1px solid #e6e6e6',
        padding: '1rem',
        borderRadius: 8,
        maxWidth: 800,
        margin: '0 auto'
    } as React.CSSProperties,
    row: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 12,
    } as React.CSSProperties,
    rowInline: {
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        marginBottom: 12,
    } as React.CSSProperties,
    label: {
        fontSize: 13,
        fontWeight: 500,
        color: '#374151',
        marginBottom: 6,
    } as React.CSSProperties,
    input: {
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        fontSize: 14,
        width: '100%',
        boxSizing: 'border-box'
    } as React.CSSProperties,
    inputSmall: {
        padding: '6px 8px',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        fontSize: 13,
        width: '100%'
    } as React.CSSProperties,
    select: {
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        fontSize: 14,
        width: '100%',
        marginBottom: 8
    } as React.CSSProperties,
    tagList: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
    } as React.CSSProperties,
    tag: {
        padding: '6px 10px',
        borderRadius: 20,
        border: '1px solid #e5e7eb',
        background: '#f8fafc',
        fontSize: 13,
        cursor: 'pointer',
        transition: 'opacity 0.15s ease',
    } as React.CSSProperties,
    newTagRow: {
        display: 'flex',
        gap: 8,
    } as React.CSSProperties,
    smallBtn: {
        padding: '6px 10px',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        background: '#ffffff',
        cursor: 'pointer',
        fontSize: '14px'
    } as React.CSSProperties,
    actions: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 8,
        marginTop: 8
    } as React.CSSProperties,
    ghostBtn: {
        padding: '8px 12px',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
        background: '#fff',
        cursor: 'pointer'
    } as React.CSSProperties,
    primaryBtn: {
        padding: '8px 12px',
        borderRadius: 6,
        border: 'none',
        background: '#3b82f6',
        color: '#fff',
        cursor: 'pointer'
    } as React.CSSProperties,
    error: {
        color: '#b91c1c',
        fontSize: 13,
        marginTop: 6
    } as React.CSSProperties,
}

export default AddTask
