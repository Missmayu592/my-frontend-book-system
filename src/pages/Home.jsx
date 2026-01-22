// pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { Plus, Search, RefreshCw } from 'lucide-react';
import BookTable from '../components/BookTable';
import BookForm from '../components/BookForm';
import LoadingSpinner from '../components/LoadingSpinner';
import './HomePage.css';

const API_URL = 'http://localhost:5000/api/books';

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [searchTerm, books]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setBooks(data);
      setFilteredBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
      alert('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      });
      
      if (response.ok) {
        await fetchBooks();
        setShowForm(false);
        alert('Book added successfully!');
      }
    } catch (error) {
      console.error('Error adding book:', error);
      alert('Failed to add book');
    }
  };

  const handleUpdateBook = async (bookData) => {
    try {
      const response = await fetch(`${API_URL}/${bookData.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      });
      
      if (response.ok) {
        await fetchBooks();
        setShowForm(false);
        setEditingBook(null);
        alert('Book updated successfully!');
      }
    } catch (error) {
      console.error('Error updating book:', error);
      alert('Failed to update book');
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          await fetchBooks();
          alert('Book deleted successfully!');
        }
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Failed to delete book');
      }
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 className="page-title">Book Inventory Management</h1>
        <p className="page-subtitle">Manage your book collection with ease</p>
      </div>

      <div className="controls-section">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by title, author, or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="action-buttons-group">
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={20} />
            Add New Book
          </button>
          <button className="btn-secondary" onClick={fetchBooks}>
            <RefreshCw size={20} />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filteredBooks.length === 0 ? (
        <div className="empty-state">
          <p>No books found. Add your first book to get started!</p>
        </div>
      ) : (
        <BookTable
          books={filteredBooks}
          onEdit={handleEdit}
          onDelete={handleDeleteBook}
        />
      )}

      {showForm && (
        <BookForm
          book={editingBook}
          onSubmit={editingBook ? handleUpdateBook : handleAddBook}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

export default HomePage;