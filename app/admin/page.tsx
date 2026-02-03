"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";
import { storageService } from "../lib/storage";
import { ContactMessage } from "../types";
import ProtectedRoute from "../components/ProtectedRoute";

const AdminDashboard = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null
  );
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const allMessages = storageService.getMessages();
    setTimeout(() => setMessages(allMessages), 0);
  }, []);

  const loadMessages = () => {
    const allMessages = storageService.getMessages();
    setMessages(allMessages);
  };

  const filteredMessages =
    filter === "unread" ? messages.filter((msg) => !msg.read) : messages;

  const handleMarkAsRead = (id: string) => {
    storageService.markAsRead(id);
    loadMessages();
    if (selectedMessage?.id === id) {
      setSelectedMessage((prev) => (prev ? { ...prev, read: true } : null));
    }
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm("Are you sure you want to delete this message?")) {
      storageService.deleteMessage(id);
      loadMessages();
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const unreadCount = messages.filter((msg) => !msg.read).length;

  return (
    <ProtectedRoute>
      <div className="admin-dashboard">
        <div className="container">
          {/* Admin Header */}
          <div className="admin-header">
            <div>
              <h1>Admin Dashboard</h1>
              <p className="subtitle">Manage contact messages</p>
            </div>
            <div className="admin-actions">
              <div className="message-stats">
                <span className="total-messages">Total: {messages.length}</span>
                <span className="unread-messages">Unread: {unreadCount}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>

          <div className="admin-content">
            {/* Messages List */}
            <div className="messages-section card">
              <div className="section-header">
                <h2>Contact Messages</h2>
                <div className="filter-buttons">
                  <button
                    className={`filter-btn ${filter === "all" ? "active" : ""}`}
                    onClick={() => setFilter("all")}
                  >
                    All Messages
                  </button>
                  <button
                    className={`filter-btn ${
                      filter === "unread" ? "active" : ""
                    }`}
                    onClick={() => setFilter("unread")}
                  >
                    Unread ({unreadCount})
                  </button>
                </div>
              </div>

              {filteredMessages.length === 0 ? (
                <div className="empty-state">
                  <p>No messages found</p>
                </div>
              ) : (
                <div className="messages-list">
                  {filteredMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`message-item ${
                        !message.read ? "unread" : ""
                      } ${
                        selectedMessage?.id === message.id ? "selected" : ""
                      }`}
                      onClick={() => setSelectedMessage(message)}
                    >
                      <div className="message-preview">
                        <div className="message-header">
                          <h3>{message.name}</h3>
                          <span className="message-date">
                            {new Date(message.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="message-email">{message.email}</p>
                        <p className="message-excerpt">
                          {message.message.substring(0, 100)}...
                        </p>
                        {!message.read && (
                          <span className="unread-badge">NEW</span>
                        )}
                      </div>
                      <div className="message-actions">
                        {!message.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkAsRead(message.id);
                            }}
                            className="action-btn mark-read"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteMessage(message.id);
                          }}
                          className="action-btn delete"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Message Details */}
            <div className="message-details-section card">
              {selectedMessage ? (
                <>
                  <div className="details-header">
                    <h2>Message Details</h2>
                    <div className="message-meta">
                      <span className="message-id">
                        ID: {selectedMessage.id}
                      </span>
                      <span
                        className={`status-badge ${
                          selectedMessage.read ? "read" : "unread"
                        }`}
                      >
                        {selectedMessage.read ? "READ" : "UNREAD"}
                      </span>
                    </div>
                  </div>

                  <div className="sender-info">
                    <h3>Sender Information</h3>
                    <p>
                      <strong>Name:</strong> {selectedMessage.name}
                    </p>
                    <p>
                      <strong>Email:</strong>
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="email-link"
                      >
                        {selectedMessage.email}
                      </a>
                    </p>
                    <p>
                      <strong>Date:</strong>{" "}
                      {new Date(selectedMessage.date).toLocaleString()}
                    </p>
                  </div>

                  <div className="message-content">
                    <h3>Message</h3>
                    <div className="message-text">
                      {selectedMessage.message}
                    </div>
                  </div>

                  <div className="details-actions">
                    {!selectedMessage.read && (
                      <button
                        onClick={() => handleMarkAsRead(selectedMessage.id)}
                        className="btn btn-primary"
                      >
                        Mark as Read
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteMessage(selectedMessage.id)}
                      className="btn btn-secondary"
                    >
                      Delete Message
                    </button>
                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: Your message&body=Dear ${selectedMessage.name},%0D%0A%0D%0A`}
                      className="btn btn-primary"
                    >
                      Reply via Email
                    </a>
                  </div>
                </>
              ) : (
                <div className="no-selection">
                  <h3>Select a message</h3>
                  <p>
                    Click on any message from the list to view its details here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <style jsx>{`
          .admin-dashboard {
            padding: 2rem 0;
            min-height: 100vh;
          }

          .admin-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border);
          }

          .admin-header h1 {
            margin-bottom: 0.25rem;
          }

          .subtitle {
            color: var(--text-light);
          }

          .admin-actions {
            display: flex;
            gap: 1.5rem;
            align-items: center;
          }

          .message-stats {
            display: flex;
            gap: 1rem;
          }

          .total-messages,
          .unread-messages {
            padding: 0.5rem 1rem;
            border-radius: var(--radius-md);
            font-weight: 500;
          }

          .total-messages {
            background-color: var(--surface);
            color: var(--text-dark);
          }

          .unread-messages {
            background-color: #fee2e2;
            color: #991b1b;
          }

          .admin-content {
            display: grid;
            grid-template-columns: 1fr 1.5fr;
            gap: 2rem;
          }

          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
          }

          .filter-buttons {
            display: flex;
            gap: 0.5rem;
          }

          .filter-btn {
            padding: 0.5rem 1rem;
            border: 1px solid var(--border);
            background: white;
            border-radius: var(--radius-md);
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .filter-btn.active {
            background-color: var(--primary);
            color: white;
            border-color: var(--primary);
          }

          .filter-btn:hover {
            background-color: var(--surface);
          }

          .filter-btn.active:hover {
            background-color: var(--primary-dark);
          }

          .empty-state {
            text-align: center;
            padding: 3rem;
            color: var(--text-light);
          }

          .messages-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            max-height: 600px;
            overflow-y: auto;
          }

          .message-item {
            padding: 1rem;
            border: 1px solid var(--border);
            border-radius: var(--radius-md);
            cursor: pointer;
            transition: all 0.3s ease;
            background: white;
          }

          .message-item:hover {
            background-color: var(--surface);
            transform: translateX(4px);
          }

          .message-item.selected {
            border-color: var(--primary);
            background-color: #eff6ff;
          }

          .message-item.unread {
            border-left: 4px solid var(--primary);
            background-color: #f8fafc;
          }

          .message-preview {
            position: relative;
          }

          .message-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
          }

          .message-header h3 {
            margin: 0;
            font-size: 1rem;
          }

          .message-date {
            font-size: 0.875rem;
            color: var(--text-light);
          }

          .message-email {
            font-size: 0.875rem;
            color: var(--primary);
            margin-bottom: 0.5rem;
            word-break: break-all;
          }

          .message-excerpt {
            font-size: 0.875rem;
            color: var(--text-light);
            margin: 0;
          }

          .unread-badge {
            position: absolute;
            top: 0;
            right: 0;
            background-color: var(--primary);
            color: white;
            padding: 0.25rem 0.5rem;
            border-radius: var(--radius-sm);
            font-size: 0.75rem;
            font-weight: 600;
          }

          .message-actions {
            display: flex;
            gap: 0.5rem;
            margin-top: 0.75rem;
            justify-content: flex-end;
          }

          .action-btn {
            padding: 0.25rem 0.75rem;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border);
            background: white;
            font-size: 0.75rem;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .action-btn.mark-read {
            color: var(--primary);
            border-color: var(--primary);
          }

          .action-btn.mark-read:hover {
            background-color: var(--primary);
            color: white;
          }

          .action-btn.delete {
            color: #dc2626;
            border-color: #fca5a5;
          }

          .action-btn.delete:hover {
            background-color: #dc2626;
            color: white;
          }

          .message-details-section {
            padding: 1.5rem;
          }

          .details-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border);
          }

          .message-meta {
            display: flex;
            gap: 1rem;
            align-items: center;
          }

          .message-id {
            font-size: 0.875rem;
            color: var(--text-light);
          }

          .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: var(--radius-sm);
            font-size: 0.75rem;
            font-weight: 600;
          }

          .status-badge.read {
            background-color: #d1fae5;
            color: #065f46;
          }

          .status-badge.unread {
            background-color: #fee2e2;
            color: #991b1b;
          }

          .sender-info {
            margin-bottom: 1.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid var(--border);
          }

          .sender-info h3,
          .message-content h3 {
            margin-bottom: 1rem;
            color: var(--text-dark);
          }

          .sender-info p {
            margin-bottom: 0.5rem;
          }

          .email-link {
            color: var(--primary);
            margin-left: 0.5rem;
            text-decoration: underline;
          }

          .message-text {
            background-color: var(--surface);
            padding: 1rem;
            border-radius: var(--radius-md);
            white-space: pre-wrap;
            line-height: 1.6;
          }

          .details-actions {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border);
          }

          .details-actions .btn {
            flex: 1;
          }

          .no-selection {
            text-align: center;
            padding: 3rem 1rem;
            color: var(--text-light);
          }

          .no-selection h3 {
            margin-bottom: 1rem;
            color: var(--text-dark);
          }

          @media (max-width: 1024px) {
            .admin-content {
              grid-template-columns: 1fr;
            }

            .messages-list {
              max-height: 400px;
            }
          }

          @media (max-width: 768px) {
            .admin-header {
              flex-direction: column;
              gap: 1rem;
              align-items: flex-start;
            }

            .admin-actions {
              width: 100%;
              justify-content: space-between;
            }

            .details-actions {
              flex-direction: column;
            }
          }
        `}</style>
      </div>
    </ProtectedRoute>
  );
};

export default AdminDashboard;
