import { ContactMessage } from '../types';

// Key for localStorage
const MESSAGES_KEY = 'portfolio_contact_messages';
const ADMIN_KEY = 'portfolio_admin_auth';

// Mock admin credentials
const ADMIN_CREDENTIALS = {
  email: 'rayimbek@gmail.com',
  password: 'rayim7762'
};

// Contact Messages CRUD operations
export const storageService = {
  // Contact Messages
  getMessages(): ContactMessage[] {
    try {
      if (typeof window === 'undefined') return [];
      const messages = localStorage.getItem(MESSAGES_KEY);
      return messages ? JSON.parse(messages) : [];
    } catch (error) {
      console.error('Error getting messages:', error);
      return [];
    }
  },

  saveMessage(message: Omit<ContactMessage, 'id' | 'date' | 'read'>): ContactMessage {
    try {
      const messages = this.getMessages();
      const newMessage: ContactMessage = {
        ...message,
        id: Date.now().toString(),
        date: new Date().toISOString(),
        read: false
      };
      
      const updatedMessages = [...messages, newMessage];
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(updatedMessages));
      return newMessage;
    } catch (error) {
      console.error('Error saving message:', error);
      throw error;
    }
  },

  markAsRead(id: string): void {
    try {
      const messages = this.getMessages();
      const updatedMessages = messages.map(msg => 
        msg.id === id ? { ...msg, read: true } : msg
      );
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(updatedMessages));
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  },

  deleteMessage(id: string): void {
    try {
      const messages = this.getMessages();
      const updatedMessages = messages.filter(msg => msg.id !== id);
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(updatedMessages));
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  },

  // Admin Authentication
  login(email: string, password: string): boolean {
    try {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        localStorage.setItem(ADMIN_KEY, 'true');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error logging in:', error);
      return false;
    }
  },

  logout(): void {
    try {
      localStorage.removeItem(ADMIN_KEY);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  },

  isAuthenticated(): boolean {
    try {
      if (typeof window === 'undefined') return false;
      return localStorage.getItem(ADMIN_KEY) === 'true';
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  }
};