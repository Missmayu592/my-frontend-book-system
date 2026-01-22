// pages/BookDetailsPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Book, Globe, FileText } from 'lucide-react';

import './BookDetailsPage.css';
import LoadingSpinner from '../components/LoadingSpinner';

const API_URL = 'http://localhost:5000/api/books';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookDetails();
  }, [id]);

  const fetchBookDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}`);
      if (response.ok) {
        const data = await response.json();
        setBook(data);
      } else {
        alert('Book not found');
        navigate('/');
      }
    } catch (error) {
      console.error('Error fetching book details:', error);
      alert('Failed to fetch book details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!book) {
    return null;
  }

  return (
    <div className="book-details-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <ArrowLeft size={20} />
        Back to Library
      </button>

      <div className="book-details-container">
        <div className="book-header">
          <div className="book-cover">
            <Book size={80} />
          </div>
          <div className="book-header-info">
            <h1 className="book-title-detail">{book.title}</h1>
            <p className="book-author-detail">
              <User size={18} />
              {book.author}
            </p>
            <div className="book-meta">
              <span className="meta-badge">{book.genre}</span>
              <span className="meta-badge">{book.language}</span>
            </div>
          </div>
        </div>

        <div className="book-info-grid">
          <div className="info-card">
            <div className="info-icon">
              <FileText size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">ISBN</span>
              <span className="info-value">{book.isbn}</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Calendar size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Published</span>
              <span className="info-value">
                {new Date(book.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Globe size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Publisher</span>
              <span className="info-value">{book.publisher}</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Book size={24} />
            </div>
            <div className="info-content">
              <span className="info-label">Pages</span>
              <span className="info-value">{book.pages}</span>
            </div>
          </div>
        </div>

        <div className="book-overview">
          <h2>Overview</h2>
          <p>{book.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;