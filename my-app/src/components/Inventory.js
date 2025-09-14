// components/Inventory.js
import React, { useState } from "react";
import InventoryTable from "./InventoryTable";
import ProductForm from "./ProductForm";
import "./Inventory.css";

const Inventory = ({ 
  books, 
  onAdd, 
  onEdit, 
  onDelete, 
  isFormOpen, 
  editingBook, 
  onAddBook, 
  onUpdateBook, 
  onCloseForm 
}) => {
  const [search, setSearch] = useState("");

  // Filter books based on search term
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase()) ||
    book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="page-header">
        <h1>Inventory Management</h1>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button className="add-btn" onClick={onAdd}>
            Add New Book
          </button>
        </div>
      </div>
      
      <InventoryTable books={filteredBooks} onEdit={onEdit} onDelete={onDelete} />
      
      {isFormOpen && (
        <ProductForm 
          book={editingBook}
          onSubmit={editingBook ? onUpdateBook : onAddBook}
          onCancel={onCloseForm}
        />
      )}
    </div>
  );
};

export default Inventory;
