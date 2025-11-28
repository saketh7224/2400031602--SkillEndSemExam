import React, { useReducer, useState } from 'react';

const initialStudents = [
  { id: 1, name: 'Aisha Khan', present: false },
  { id: 2, name: 'Ravi Patel', present: true },
  { id: 3, name: 'Meera Sharma', present: false },
  { id: 4, name: 'Ben', present: false },
];

const initialState = {
  students: initialStudents,
};

function reducer(state, action) {
  switch (action.type) {
    case 'MARK_PRESENT':
      return {
        ...state,
        students: state.students.map(s => (s.id === action.id ? { ...s, present: true } : s)),
      };

    case 'MARK_ABSENT':
      return {
        ...state,
        students: state.students.map(s => (s.id === action.id ? { ...s, present: false } : s)),
      };

    case 'TOGGLE':
      return {
        ...state,
        students: state.students.map(s => (s.id === action.id ? { ...s, present: !s.present } : s)),
      };

    case 'MARK_ALL_PRESENT':
      return { ...state, students: state.students.map(s => ({ ...s, present: true })) };

    case 'MARK_ALL_ABSENT':
      return { ...state, students: state.students.map(s => ({ ...s, present: false })) };

    case 'RESET':
      return { ...state, students: initialStudents.map(s => ({ ...s })) };

    case 'ADD_STUDENT': {
      const name = (action.name || '').trim();
      if (!name) return state;
      const id = Date.now();
      return { ...state, students: [...state.students, { id, name, present: false }] };
    }

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [newName, setNewName] = useState('');
  const [showFinal, setShowFinal] = useState(false);

  const presentCount = state.students.filter(s => s.present).length;
  const absentCount = state.students.length - presentCount;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Classroom Attendance (useReducer)</h2>

        <div style={styles.controls}>
          <input
            placeholder="Add student name"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            style={styles.input}
          />
          <button
            style={styles.btn}
            onClick={() => {
              dispatch({ type: 'ADD_STUDENT', name: newName });
              setNewName('');
            }}
          >
            Add
          </button>

          <button style={styles.btn} onClick={() => dispatch({ type: 'MARK_ALL_PRESENT' })}>
            Mark All Present
          </button>
          <button style={styles.btn} onClick={() => dispatch({ type: 'MARK_ALL_ABSENT' })}>
            Mark All Absent
          </button>
          <button
            style={{ ...styles.btn, background: '#f44336' }}
            onClick={() => dispatch({ type: 'RESET' })}
          >
            Reset List
          </button>
        </div>

        <div style={styles.stats}>
          <strong>Present:</strong> {presentCount} &nbsp; | &nbsp; <strong>Absent:</strong> {absentCount}
        </div>

        <ul style={styles.list}>
          {state.students.map(student => (
            <li key={student.id} style={styles.listItem}>
              <div>
                <input
                  type="checkbox"
                  checked={student.present}
                  onChange={() => dispatch({ type: 'TOGGLE', id: student.id })}
                />
                <span style={{ marginLeft: 8 }}>{student.name}</span>
              </div>

              <div>
                <button
                  style={styles.smallBtn}
                  onClick={() => dispatch({ type: 'MARK_PRESENT', id: student.id })}
                >
                  Present
                </button>
                <button
                  style={{ ...styles.smallBtn, background: '#ffcdd2' }}
                  onClick={() => dispatch({ type: 'MARK_ABSENT', id: student.id })}
                >
                  Absent
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 12 }}>
          <label style={{ marginRight: 8 }}>
            <input
              type="checkbox"
              checked={showFinal}
              onChange={e => setShowFinal(e.target.checked)}
            />{' '}
            Show final attendance table
          </label>
        </div>

        {showFinal && (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {state.students.map((s, idx) => (
                <tr key={s.id} style={styles.tr}>
                  <td style={styles.td}>{idx + 1}</td>
                  <td style={styles.td}>{s.name}</td>
                  <td style={styles.td}>{s.present ? 'Present' : 'Absent'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 20, fontFamily: 'Arial, sans-serif', background: '#f5f7fb', minHeight: '100vh' },
  card: { maxWidth: 800, margin: '0 auto', background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' },
  title: { margin: 0, marginBottom: 12 },
  controls: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
  input: { padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', minWidth: 200 },
  btn: { padding: '8px 12px', borderRadius: 6, border: 'none', background: '#1976d2', color: '#fff', cursor: 'pointer' },
  stats: { marginTop: 12, color: '#333' },
  list: { listStyle: 'none', padding: 0, marginTop: 12 },
  listItem: { display: 'flex', justifyContent: 'space-between', padding: '10px 8px', borderBottom: '1px solid #eee', alignItems: 'center' },
  smallBtn: { padding: '6px 10px', marginLeft: 6, borderRadius: 6, border: 'none', background: '#c8e6c9', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: 12 },
  th: { textAlign: 'left', padding: '8px 6px', borderBottom: '2px solid #ddd' },
  td: { padding: '8px 6px', borderBottom: '1px solid #f0f0f0' },
  tr: {},
};
