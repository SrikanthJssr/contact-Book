// Contact routes - Handles all contact-related API endpoints
const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

// GET /contacts - Fetch all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ name: 1 });
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ 
      error: 'Failed to fetch contacts',
      message: error.message 
    });
  }
});

// POST /contacts - Add a new contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Validate required fields
    if (!name || !email || !phone) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'Name, email, and phone are required fields'
      });
    }

    // Check if contact with same email already exists
    const existingContact = await Contact.findOne({ email });
    if (existingContact) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'Contact with this email already exists'
      });
    }

    const newContact = new Contact({ name, email, phone });
    const savedContact = await newContact.save();
    
    res.status(201).json(savedContact);
  } catch (error) {
    console.error('Error creating contact:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        error: 'Validation failed',
        message: validationErrors.join(', ')
      });
    }

    res.status(500).json({ 
      error: 'Failed to create contact',
      message: error.message 
    });
  }
});

// DELETE /contacts/:id - Delete a contact
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: 'Invalid contact ID format'
      });
    }

    const deletedContact = await Contact.findByIdAndDelete(id);
    
    if (!deletedContact) {
      return res.status(404).json({
        error: 'Contact not found'
      });
    }

    res.json({ 
      message: 'Contact deleted successfully',
      deletedContact 
    });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ 
      error: 'Failed to delete contact',
      message: error.message 
    });
  }
});

module.exports = router;