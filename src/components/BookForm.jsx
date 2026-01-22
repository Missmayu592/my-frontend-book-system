// components/BookForm.js
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './BookForm.css';

const BookForm = ({ book, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publishedDate: '',
    publisher: '',
    pages: '',
    genre: '',
    language: '',
    overview: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setFormData(book);
    }
  }, [book]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!formData.isbn.trim()) {
      newErrors.isbn = 'ISBN is required';
    } else if (!/^[\d-]+$/.test(formData.isbn)) {
      newErrors.isbn = 'ISBN must contain only numbers and dashes';
    }

    if (!formData.publishedDate) {
      newErrors.publishedDate = 'Published date is required';
    }

    if (!formData.publisher.trim()) {
      newErrors.publisher = 'Publisher is required';
    }

    if (!formData.pages) {
      newErrors.pages = 'Pages is required';
    } else if (isNaN(formData.pages) || parseInt(formData.pages) <= 0) {
      newErrors.pages = 'Pages must be a positive number';
    }

    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required';
    }

    if (!formData.language.trim()) {
      newErrors.language = 'Language is required';
    }

    if (!formData.overview.trim()) {
      newErrors.overview = 'Overview is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-row">
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label>Author *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={errors.author ? 'error' : ''}
              />
              {errors.author && <span className="error-message">{errors.author}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>ISBN *</label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                placeholder="978-0743273565"
                className={errors.isbn ? 'error' : ''}
              />
              {errors.isbn && <span className="error-message">{errors.isbn}</span>}
            </div>

            <div className="form-group">
              <label>Published Date *</label>
              <input
                type="date"
                name="publishedDate"
                value={formData.publishedDate}
                onChange={handleChange}
                className={errors.publishedDate ? 'error' : ''}
              />
              {errors.publishedDate && <span className="error-message">{errors.publishedDate}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Publisher *</label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                className={errors.publisher ? 'error' : ''}
              />
              {errors.publisher && <span className="error-message">{errors.publisher}</span>}
            </div>

            <div className="form-group">
              <label>Pages *</label>
              <input
                type="number"
                name="pages"
                value={formData.pages}
                onChange={handleChange}
                min="1"
                className={errors.pages ? 'error' : ''}
              />
              {errors.pages && <span className="error-message">{errors.pages}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Genre *</label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className={errors.genre ? 'error' : ''}
              />
              {errors.genre && <span className="error-message">{errors.genre}</span>}
            </div>

            <div className="form-group">
              <label>Language *</label>
              <input
                type="text"
                name="language"
                value={formData.language}
                onChange={handleChange}
                className={errors.language ? 'error' : ''}
              />
              {errors.language && <span className="error-message">{errors.language}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Overview *</label>
            <textarea
              name="overview"
              value={formData.overview}
              onChange={handleChange}
              rows="4"
              className={errors.overview ? 'error' : ''}
            />
            {errors.overview && <span className="error-message">{errors.overview}</span>}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {book ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;