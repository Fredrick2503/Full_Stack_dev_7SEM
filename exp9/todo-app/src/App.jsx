// import { useEffect, useMemo, useState } from 'react'
// import './App.css'

// const STORAGE_KEY = 'daylight-tasks-v1'
// const today = () => {
//   const date = new Date()
//   return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
// }

// const dateOffset = (days) => {
//   const date = new Date()
//   date.setDate(date.getDate() + days)
//   return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
// }

// const starterTasks = [
//   { id: 1, title: 'Review the Q3 product roadmap', details: 'Add feedback before the team sync.', category: 'Work', priority: 'High', dueDate: today(), completed: false },
//   { id: 2, title: 'Send the project update to Olivia', details: '', category: 'Work', priority: 'Medium', dueDate: today(), completed: false },
//   { id: 3, title: 'Pick up groceries for the week', details: 'Oat milk, avocados, and pasta.', category: 'Personal', priority: 'Low', dueDate: today(), completed: true },
//   { id: 4, title: 'Book a table for Friday night', details: '', category: 'Personal', priority: 'Medium', dueDate: dateOffset(1), completed: false },
//   { id: 5, title: 'Read 20 pages', details: 'Finally start that book on the nightstand.', category: 'Learning', priority: 'Low', dueDate: dateOffset(2), completed: false },
// ]

// const sections = [
//   { id: 'inbox', label: 'Inbox', icon: 'inbox' },
//   { id: 'today', label: 'Today', icon: 'sun' },
//   { id: 'upcoming', label: 'Upcoming', icon: 'calendar' },
//   { id: 'completed', label: 'Completed', icon: 'check' },
// ]

// function Icon({ name, size = 18 }) {
//   const paths = {
//     inbox: <><path d="M4 5h16v14H4z" /><path d="M4 13h4l2 3h4l2-3h4" /></>,
//     sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
//     calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
//     check: <><path d="m5 12 4 4L19 6" /><circle cx="12" cy="12" r="9" /></>,
//     flag: <><path d="M5 21V5m0 0c6-4 8 4 14 0v10c-6 4-8-4-14 0" /></>,
//     plus: <><path d="M12 5v14M5 12h14" /></>,
//     search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
//     bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" /></>,
//     more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
//     trash: <><path d="M3 6h18m-2 0-1 14H6L5 6m3 0V4h8v2m-7 4v6m4-6v6" /></>,
//     edit: <><path d="m16 4 4 4L9 19l-5 1 1-5zM14 6l4 4" /></>,
//     close: <><path d="m18 6-12 12M6 6l12 12" /></>,
//     arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
//     sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2z" /></>,
//   }

//   return (
//     <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//       {paths[name]}
//     </svg>
//   )
// }

// function readTasks() {
//   try {
//     const stored = window.localStorage.getItem(STORAGE_KEY)
//     if (!stored) return starterTasks
//     const parsed = JSON.parse(stored)
//     if (!Array.isArray(parsed)) throw new Error('Saved tasks are not a list.')
//     return parsed
//   } catch (error) {
//     console.error('Unable to load saved tasks:', error)
//     return starterTasks
//   }
// }

// function formatDueDate(value) {
//   if (!value) return 'No date'
//   if (value === today()) return 'Today'
//   if (value === dateOffset(1)) return 'Tomorrow'
//   return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
// }

// function App() {
//   const [tasks, setTasks] = useState(readTasks)
//   const [activeSection, setActiveSection] = useState('today')
//   const [activeCategory, setActiveCategory] = useState('All')
//   const [query, setQuery] = useState('')
//   const [dialogOpen, setDialogOpen] = useState(false)
//   const [editingTask, setEditingTask] = useState(null)
//   const [menuTask, setMenuTask] = useState(null)
//   const [storageError, setStorageError] = useState(false)
//   const [form, setForm] = useState({ title: '', details: '', category: 'Work', priority: 'Medium', dueDate: today() })

//   useEffect(() => {
//     try {
//       window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
//       setStorageError(false)
//     } catch (error) {
//       console.error('Unable to save tasks:', error)
//       setStorageError(true)
//     }
//   }, [tasks])

//   const categories = useMemo(() => ['Work', 'Personal', 'Learning', 'Health'], [])
//   const counts = useMemo(() => ({
//     inbox: tasks.filter((task) => !task.completed).length,
//     today: tasks.filter((task) => !task.completed && task.dueDate === today()).length,
//     upcoming: tasks.filter((task) => !task.completed && task.dueDate > today()).length,
//     completed: tasks.filter((task) => task.completed).length,
//   }), [tasks])

//   const filteredTasks = useMemo(() => {
//     return tasks.filter((task) => {
//       const sectionMatch = activeSection === 'inbox'
//         ? !task.completed
//         : activeSection === 'today'
//           ? !task.completed && task.dueDate === today()
//           : activeSection === 'upcoming'
//             ? !task.completed && task.dueDate > today()
//             : task.completed
//       const categoryMatch = activeCategory === 'All' || task.category === activeCategory
//       const searchMatch = `${task.title} ${task.details} ${task.category}`.toLowerCase().includes(query.toLowerCase())
//       return sectionMatch && categoryMatch && searchMatch
//     }).sort((a, b) => Number(a.completed) - Number(b.completed) || (a.dueDate || '').localeCompare(b.dueDate || ''))
//   }, [activeCategory, activeSection, query, tasks])

//   const openNewTask = () => {
//     setEditingTask(null)
//     setForm({ title: '', details: '', category: activeCategory === 'All' ? 'Work' : activeCategory, priority: 'Medium', dueDate: activeSection === 'upcoming' ? dateOffset(1) : today() })
//     setDialogOpen(true)
//   }

//   const openEditTask = (task) => {
//     setEditingTask(task)
//     setForm({ title: task.title, details: task.details, category: task.category, priority: task.priority, dueDate: task.dueDate })
//     setMenuTask(null)
//     setDialogOpen(true)
//   }

//   const saveTask = (event) => {
//     event.preventDefault()
//     const title = form.title.trim()
//     if (!title) return

//     if (editingTask) {
//       setTasks((current) => current.map((task) => task.id === editingTask.id ? { ...task, ...form, title } : task))
//     } else {
//       setTasks((current) => [{ ...form, title, id: Date.now(), completed: false }, ...current])
//     }
//     setDialogOpen(false)
//   }

//   const toggleTask = (id) => {
//     setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
//     setMenuTask(null)
//   }

//   const deleteTask = (id) => {
//     setTasks((current) => current.filter((task) => task.id !== id))
//     setMenuTask(null)
//   }

//   const pageTitle = activeSection === 'today' ? 'Today' : sections.find((section) => section.id === activeSection)?.label
//   const progress = counts.today ? Math.round((tasks.filter((task) => task.completed && task.dueDate === today()).length / (counts.today + tasks.filter((task) => task.completed && task.dueDate === today()).length)) * 100) : 0

//   return (
//     <div className="app-shell">
//       <aside className="sidebar">
//         <a className="brand" href="#" aria-label="Daylight home" onClick={(event) => event.preventDefault()}>
//           <span className="brand-mark"><Icon name="sparkle" size={20} /></span>
//           <span>daylight<span className="brand-period">.</span></span>
//         </a>

//         <button className="new-task-button" type="button" onClick={openNewTask}>
//           <Icon name="plus" size={18} />
//           <span>New task</span>
//           <kbd>N</kbd>
//         </button>

//         <div className="sidebar-label">MENU</div>
//         <nav className="primary-nav" aria-label="Task views">
//           {sections.map((section) => (
//             <button className={`nav-item ${activeSection === section.id ? 'active' : ''}`} key={section.id} onClick={() => { setActiveSection(section.id); setActiveCategory('All') }} type="button">
//               <Icon name={section.icon} />
//               <span>{section.label}</span>
//               <span className="nav-count">{counts[section.id]}</span>
//             </button>
//           ))}
//         </nav>

//         <div className="sidebar-label projects-label">YOUR SPACES <button type="button" aria-label="Add space" onClick={openNewTask}><Icon name="plus" size={15} /></button></div>
//         <nav className="category-nav" aria-label="Task categories">
//           {categories.map((category, index) => (
//             <button className={`category-item ${activeCategory === category ? 'active' : ''}`} key={category} onClick={() => { setActiveCategory(activeCategory === category ? 'All' : category); setActiveSection('inbox') }} type="button">
//               <span className={`category-dot dot-${index}`} />
//               <span>{category}</span>
//               <span className="nav-count">{tasks.filter((task) => task.category === category && !task.completed).length}</span>
//             </button>
//           ))}
//         </nav>

//         <div className="sidebar-bottom">
//           <div className="quote-card">
//             <span className="quote-sparkle"><Icon name="sparkle" size={17} /></span>
//             <p>Small steps every day add up to big things.</p>
//             <span className="quote-credit">— James Clear</span>
//           </div>
//           <button className="profile-button" type="button">
//             <span className="avatar">J</span>
//             <span className="profile-copy"><strong>Jamie Parker</strong><small>Free plan</small></span>
//             <Icon name="more" size={18} />
//           </button>
//         </div>
//       </aside>

//       <main className="main-area">
//         <header className="topbar">
//           <div className="breadcrumbs"><span>My tasks</span><span className="crumb-slash">/</span><strong>{pageTitle}</strong></div>
//           <div className="topbar-actions">
//             <label className="search-box">
//               <Icon name="search" size={17} />
//               <input aria-label="Search tasks" placeholder="Search anything..." value={query} onChange={(event) => setQuery(event.target.value)} />
//               <kbd>⌘ K</kbd>
//             </label>
//             <button className="icon-button notification-button" type="button" aria-label="Notifications"><Icon name="bell" size={19} /><span /></button>
//             <span className="topbar-avatar">J</span>
//           </div>
//         </header>

//         <div className="page-content">
//           <section className="welcome-row">
//             <div>
//               <p className="eyebrow">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</p>
//               <h1>{activeSection === 'today' ? 'Good morning, Jamie' : pageTitle}<span className="heading-period">.</span></h1>
//               <p className="welcome-subtitle">{activeSection === 'today' ? 'A fresh day is a fresh start. Let’s make it count.' : `Here’s what’s on your ${pageTitle.toLowerCase()} list.`}</p>
//             </div>
//             <button className="primary-button header-add" type="button" onClick={openNewTask}><Icon name="plus" size={18} /> Add a task</button>
//           </section>

//           {activeSection === 'today' && (
//             <section className="focus-card" aria-label="Today's progress">
//               <div className="focus-icon"><Icon name="sun" size={22} /></div>
//               <div className="focus-copy"><strong>You’re doing great!</strong><span>You’ve completed {tasks.filter((task) => task.completed && task.dueDate === today()).length} of {counts.today + tasks.filter((task) => task.completed && task.dueDate === today()).length} tasks for today.</span></div>
//               <div className="progress-wrap"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><strong>{progress}%</strong></div>
//               <span className="focus-decoration decoration-one" /><span className="focus-decoration decoration-two" />
//             </section>
//           )}

//           <section className="tasks-section">
//             <div className="tasks-heading">
//               <div className="section-title">
//                 <h2>{activeSection === 'today' ? 'Your tasks' : `${pageTitle} tasks`}</h2>
//                 <span className="task-total">{filteredTasks.length}</span>
//               </div>
//               <div className="list-tools">
//                 <span className="sort-label"><span className="sort-arrows">↕</span> Due date</span>
//                 <button className="icon-button list-menu" type="button" aria-label="More list options"><Icon name="more" /></button>
//               </div>
//             </div>

//             {filteredTasks.length > 0 ? (
//               <div className="task-list">
//                 {filteredTasks.map((task) => (
//                   <article className={`task-row ${task.completed ? 'is-completed' : ''}`} key={task.id}>
//                     <button className="task-check" type="button" aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} onClick={() => toggleTask(task.id)}>
//                       {task.completed && <Icon name="check" size={14} />}
//                     </button>
//                     <div className="task-content">
//                       <div className="task-title-line"><h3>{task.title}</h3>{task.priority === 'High' && <span className="priority-indicator" title="High priority"><Icon name="flag" size={13} /></span>}</div>
//                       {task.details && <p className="task-details">{task.details}</p>}
//                       <div className="task-meta">
//                         <span className={`category-pill category-${task.category.toLowerCase()}`}><span />{task.category}</span>
//                         <span className={`due-date ${task.dueDate < today() && !task.completed ? 'overdue' : ''}`}><Icon name="calendar" size={13} />{formatDueDate(task.dueDate)}</span>
//                         <span className={`priority-label priority-${task.priority.toLowerCase()}`}><span />{task.priority}</span>
//                       </div>
//                     </div>
//                     <div className="task-actions">
//                       <button className="task-menu-button" type="button" aria-label={`Options for ${task.title}`} onClick={() => setMenuTask(menuTask === task.id ? null : task.id)}><Icon name="more" size={18} /></button>
//                       {menuTask === task.id && (
//                         <div className="task-menu">
//                           <button type="button" onClick={() => openEditTask(task)}><Icon name="edit" size={15} /> Edit task</button>
//                           <button type="button" onClick={() => toggleTask(task.id)}><Icon name="check" size={15} /> {task.completed ? 'Reopen task' : 'Mark complete'}</button>
//                           <button className="delete-action" type="button" onClick={() => deleteTask(task.id)}><Icon name="trash" size={15} /> Delete task</button>
//                         </div>
//                       )}
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             ) : (
//               <div className="empty-state">
//                 <span className="empty-icon"><Icon name={query ? 'search' : 'check'} size={23} /></span>
//                 <h3>{query ? 'No matching tasks' : 'You’re all caught up'}</h3>
//                 <p>{query ? 'Try another search or clear your filters.' : 'Enjoy the breathing room, or add something new.'}</p>
//                 {!query && <button className="text-button" type="button" onClick={openNewTask}><Icon name="plus" size={16} /> Create a task</button>}
//               </div>
//             )}

//             <button className="add-task-row" type="button" onClick={openNewTask}><span className="add-task-plus"><Icon name="plus" size={16} /></span><span>Add a task</span></button>
//           </section>
//           <footer className="page-footer"><span>Made for a little more focus.</span><a href="#" onClick={(event) => event.preventDefault()}>Need a hand? <Icon name="arrow" size={13} /></a></footer>
//         </div>
//       </main>

//       {dialogOpen && (
//         <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialogOpen(false) }}>
//           <form className="task-dialog" onSubmit={saveTask}>
//             <div className="dialog-heading"><div><p className="eyebrow">{editingTask ? 'MAKE IT JUST RIGHT' : 'MAKE IT HAPPEN'}</p><h2>{editingTask ? 'Edit task' : 'Create a task'}</h2></div><button className="icon-button" type="button" aria-label="Close dialog" onClick={() => setDialogOpen(false)}><Icon name="close" /></button></div>
//             <label className="field-label" htmlFor="task-title">Task name</label>
//             <input id="task-title" className="form-input title-input" autoFocus maxLength={120} placeholder="What needs to get done?" required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
//             <label className="field-label" htmlFor="task-details">Notes <span>Optional</span></label>
//             <textarea id="task-details" className="form-input details-input" maxLength={300} placeholder="Add a little more detail..." rows={3} value={form.details} onChange={(event) => setForm({ ...form, details: event.target.value })} />
//             <div className="form-grid">
//               <div><label className="field-label" htmlFor="task-category">Space</label><select id="task-category" className="form-input" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{categories.map((category) => <option key={category}>{category}</option>)}</select></div>
//               <div><label className="field-label" htmlFor="task-priority">Priority</label><select id="task-priority" className="form-input" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></div>
//             </div>
//             <label className="field-label" htmlFor="task-date">Due date</label>
//             <input id="task-date" className="form-input date-input" type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} />
//             <div className="dialog-actions"><button className="cancel-button" type="button" onClick={() => setDialogOpen(false)}>Cancel</button><button className="primary-button" type="submit">{editingTask ? 'Save changes' : 'Create task'}</button></div>
//           </form>
//         </div>
//       )}
//       {storageError && <div className="storage-message" role="status">Your changes couldn’t be saved on this device.</div>}
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react';
import './App.css'; // <-- Import the CSS file here

export default function App() {
  
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React basics', completed: true },
    { id: 2, text: 'Build a simple To-Do app', completed: false },
    { id: 3, text: 'Practice CSS styling', completed: false }
  ]);

  const [inputValue, setInputValue] = useState('');

  const handleAddTask = (event) => {
    event.preventDefault();

    const trimmedText = inputValue.trim();

    if (trimmedText === '') {
      return;
    }

    const newTask = {
      id: Date.now(), // Uses the current timestamp as a quick, unique ID
      text: trimmedText,
      completed: false
    };

    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const handleToggleTask = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  const handleDeleteTask = (taskId) => {
    const remainingTasks = tasks.filter((task) => task.id !== taskId);

    setTasks(remainingTasks);
  };

  return (
    
    <div className="page-wrapper">

      <div className="todo-card">
        <h1 className="app-title">My To-Do List</h1>

        <form className="input-form" onSubmit={handleAddTask}>
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-button">
            Add
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet! Add one above to get started.</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <div
                  className="task-content"
                  onClick={() => handleToggleTask(task.id)}
                >
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.completed}
                    onChange={() => { }} // Handled by parent div onClick
                  />
                  <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                    {task.text}
                  </span>
                </div>

                {/* Button to remove this specific task */}
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}