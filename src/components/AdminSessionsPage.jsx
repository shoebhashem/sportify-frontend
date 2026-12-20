import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { backendUrl } from "../config";
import SessionDetailModal from "./SessionDetailModal";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { Calendar, Users, Trophy, Trash2, Edit2, ArrowLeft } from "lucide-react";

const AdminSessionsPage = ({ players }) => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState(null);

  // Fetch all sessions
  const fetchSessions = async () => {
    try {
      const response = await axios.get(`${backendUrl.replace('/players', '/sessions')}`);
      setSessions(response.data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Create new session and immediately open it in edit mode
  const handleCreateSession = async () => {
    try {
      const response = await axios.post(`${backendUrl.replace('/players', '/sessions')}`);
      setSessions([response.data, ...sessions]);
      setSelectedSession(response.data);
      setIsEditMode(false);
      setShowModal(true);
    } catch (error) {
      console.error("Error creating session:", error);
      alert("Failed to create session. Please try again.");
    }
  };

  // Always fetch fresh session data before opening — avoids stale state issues
  const fetchAndOpen = async (session, editMode) => {
    try {
      const response = await axios.get(`${backendUrl.replace('/players', '/sessions')}/${session._id}`);
      setSelectedSession(response.data);
    } catch {
      setSelectedSession(session); // fall back to cached if fetch fails
    }
    setIsEditMode(editMode);
    setShowModal(true);
  };

  const handleSessionClick = (session) => fetchAndOpen(session, false);
  const handleEditSession = (session) => fetchAndOpen(session, true);

  // Keep selectedSession in sync after partial saves inside the modal
  const handleSessionUpdate = (updatedSession) => {
    setSelectedSession(updatedSession);
    setSessions(prev => prev.map(s => s._id === updatedSession._id ? updatedSession : s));
  };

  // Close modal and refresh sessions
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedSession(null);
    setIsEditMode(false);
    fetchSessions(); // Refresh list
  };

  // Handle delete button click
  const handleDeleteClick = (e, session) => {
    e.stopPropagation(); // Prevent card click
    setSessionToDelete(session);
    setShowDeleteConfirm(true);
  };

  // Confirm delete
  const handleConfirmDelete = async () => {
    try {
      await axios.delete(`${backendUrl.replace('/players', '/sessions')}/${sessionToDelete._id}`);
      setSessions(sessions.filter(s => s._id !== sessionToDelete._id));
      setShowDeleteConfirm(false);
      setSessionToDelete(null);
    } catch (error) {
      console.error("Error deleting session:", error);
      alert("Failed to delete session. Please try again.");
    }
  };

  // Cancel delete
  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSessionToDelete(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-lg">Loading sessions...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Back to home */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Hem
      </Link>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Session Management</h2>
          <p className="text-gray-600 text-sm">Create and manage football sessions</p>
        </div>
        <Button onClick={handleCreateSession} className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Create New Session
        </Button>
      </div>

      {/* Sessions List */}
      {sessions.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">No sessions yet. Create your first session!</p>
          <Button onClick={handleCreateSession}>Create Session</Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session._id}
              className={session.isVm ? "p-[2px] rounded-xl bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 shadow-lg shadow-amber-300/50" : ""}
            >
            <div
              className={`p-4 rounded-xl cursor-pointer transition-shadow ${session.isVm ? "bg-gradient-to-br from-amber-50 to-white hover:from-amber-100/80 hover:to-amber-50/50" : "bg-white shadow-md hover:shadow-lg"}`}
              onClick={() => handleSessionClick(session)}
            >
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{session.name}</h3>
                    {session.isVm && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-400 text-yellow-900">VM</span>
                    )}
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{session.totalAttendees} attendees</span>
                    </div>
                    {session.numberOfTeams > 0 && (
                      <div className="flex items-center gap-1">
                        <Trophy className="w-4 h-4" />
                        <span>{session.numberOfTeams} teams</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {new Date(session.date).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditSession(session);
                    }}
                    className="p-2 text-blue-500 hover:bg-blue-50 rounded transition-colors"
                    title="Edit session"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => handleDeleteClick(e, session)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                    title="Delete session"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && sessionToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
            <h3 className="text-lg font-semibold mb-2">Confirm Delete</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete session <span className="font-semibold">{sessionToDelete.name}</span>? 
              This will also update player attendance and win counts. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 border rounded hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Session Detail Modal */}
      {showModal && selectedSession && (
        <SessionDetailModal
          session={selectedSession}
          players={players}
          isEditMode={isEditMode}
          onClose={handleCloseModal}
          onSessionUpdate={handleSessionUpdate}
        />
      )}
    </div>
  );
};

export default AdminSessionsPage;
