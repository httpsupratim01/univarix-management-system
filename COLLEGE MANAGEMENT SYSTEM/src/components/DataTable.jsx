import { useEffect, useMemo, useState } from 'react';
import { Pencil, Search, Trash2 } from 'lucide-react';
import { titleCase } from '../utils/helpers';

export default function DataTable({ rows, columns, onEdit, onDelete, filters = true }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;
  useEffect(() => { setPage(1); }, [rows]);
  const visible = useMemo(() => {
    const q = query.toLowerCase();
    return rows.filter((row) => columns.some((col) => String(row[col] ?? '').toLowerCase().includes(q)));
  }, [rows, columns, query]);
  const pageRows = visible.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));

  return (
    <div className="table-wrap">
      {filters && (
        <label className="search">
          <Search size={17} />
          <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search records" />
        </label>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((col) => <th key={col}>{titleCase(col)}</th>)}
              {(onEdit || onDelete) && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row, index) => (
              <tr key={row.id || row[columns[0]] || index}>
                {columns.map((col) => <td key={col}>{String(row[col] ?? '-')}</td>)}
                {(onEdit || onDelete) && (
                  <td className="actions">
                    {onEdit && <button className="icon-button" onClick={() => onEdit(row)} title="Edit"><Pencil size={16} /></button>}
                    {onDelete && <button className="icon-button danger" onClick={() => onDelete(row)} title="Delete"><Trash2 size={16} /></button>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="pager">
        <span>{visible.length} records</span>
        <div>
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>{page} / {pages}</span>
          <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      </footer>
    </div>
  );
}
