import { Edit, Eye, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BookTable = ({ books, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="table-container">
      <table className="book-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Published</th>
            <th>Pages</th>
            <th>Genre</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={book.id} className="table-row" style={{ animationDelay: `${index * 0.05}s` }}>
              <td><span className="id-badge">{book.id}</span></td>
              <td className="book-title">{book.title}</td>
              <td>{book.author}</td>
              <td className="isbn-cell">{book.isbn}</td>
              <td>{new Date(book.publishedDate).toLocaleDateString()}</td>
              <td>{book.pages}</td>
              <td><span className="genre-badge">{book.genre}</span></td>
              <td>
                <div className="action-buttons">
                  <button className="btn-action btn-view" onClick={() => navigate(`/book/${book.id}`)} title="View Details">
                    <Eye size={18} />
                  </button>
                  <button className="btn-action btn-edit" onClick={() => onEdit(book)} title="Edit Book">
                    <Edit size={18} />
                  </button>
                  <button className="btn-action btn-delete" onClick={() => onDelete(book.id)} title="Delete Book">
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;