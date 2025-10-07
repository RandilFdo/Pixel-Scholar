import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';
import { useBackground } from '../hooks/useBackground';

const Notes: React.FC = () => {
  const { state, dispatch } = useApp();
  const { backgroundClass, backgroundStyle } = useBackground();
  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [editNote, setEditNote] = useState({ title: '', content: '' });

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNote.title.trim() || newNote.content.trim()) {
      const note = {
        id: Date.now().toString(),
        title: newNote.title.trim() || 'Untitled Note',
        content: newNote.content.trim(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      dispatch({ type: 'ADD_NOTE', payload: note });
      setNewNote({ title: '', content: '' });
      setIsCreating(false);
    }
  };

  const handleEditNote = (note: any) => {
    setEditingNote(note.id);
    setEditNote({ title: note.title, content: note.content });
  };

  const handleUpdateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNote) {
      const updatedNote = {
        ...state.notes.find(n => n.id === editingNote)!,
        title: editNote.title.trim() || 'Untitled Note',
        content: editNote.content.trim(),
        updatedAt: new Date(),
      };
      dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
      setEditingNote(null);
      setEditNote({ title: '', content: '' });
    }
  };

  const handleDeleteNote = (id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  };

  const cancelEdit = () => {
    setEditingNote(null);
    setEditNote({ title: '', content: '' });
  };

  const cancelCreate = () => {
    setIsCreating(false);
    setNewNote({ title: '', content: '' });
  };

  const sortedNotes = [...state.notes].sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return (
    <div 
      className={`pt-20 px-4 py-8 ${backgroundClass} min-h-screen`} 
      data-theme={state.theme}
      style={backgroundStyle}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl pixel-text-gradient mb-6">NOTES 📝</h1>
          <p className="text-xl text-theme-secondary max-w-2xl mx-auto">
            Keep track of your thoughts, ideas, and important information
          </p>
        </div>

        {/* Create Note Button */}
        <div className="mb-8">
          <button
            onClick={() => setIsCreating(true)}
            className="btn-pixel-primary px-6 py-3"
          >
            + CREATE NEW NOTE
          </button>
        </div>

        {/* Create Note Form */}
        {isCreating && (
          <div className="pixel-card p-8 mb-8">
            <h3 className="text-lg text-theme-primary mb-6">CREATE NEW NOTE</h3>
            <form onSubmit={handleCreateNote} className="space-y-6">
              <div>
                <input
                  type="text"
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  placeholder="Note title..."
                  className="input-pixel w-full"
                />
              </div>
              <div>
                <textarea
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  placeholder="Write your note here..."
                  rows={6}
                  className="input-pixel w-full resize-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="btn-pixel-primary px-6 py-2"
                >
                  SAVE NOTE
                </button>
                <button
                  type="button"
                  onClick={cancelCreate}
                  className="px-6 py-2 bg-gray-600 text-white pixel-border hover:bg-gray-700 transition-colors font-bold"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Notes Grid */}
        {sortedNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedNotes.map((note) => (
              <div key={note.id} className="pixel-card p-6">
                {editingNote === note.id ? (
                  <form onSubmit={handleUpdateNote} className="space-y-4">
                    <input
                      type="text"
                      value={editNote.title}
                      onChange={(e) => setEditNote({ ...editNote, title: e.target.value })}
                      className="input-pixel w-full text-sm"
                    />
                    <textarea
                      value={editNote.content}
                      onChange={(e) => setEditNote({ ...editNote, content: e.target.value })}
                      rows={4}
                      className="input-pixel w-full resize-none text-sm"
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        className="btn-pixel-primary px-3 py-1 text-xs"
                      >
                        SAVE
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="px-3 py-1 bg-gray-600 text-white pixel-border text-xs hover:bg-gray-700 transition-colors font-bold"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg text-theme-primary truncate">
                        {note.title}
                      </h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditNote(note)}
                          className="text-indigo-600 hover:text-indigo-800 transition-colors pixel-border px-2 py-1"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-red-600 hover:text-red-800 transition-colors pixel-border px-2 py-1"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    <div className="text-theme-secondary text-sm mb-4 whitespace-pre-wrap">
                      {note.content || <em className="text-theme-secondary">No content</em>}
                    </div>
                    <div className="pixel-label text-theme-secondary">
                      Created: {new Date(note.createdAt).toLocaleDateString()}
                      {note.updatedAt.getTime() !== note.createdAt.getTime() && (
                        <span> • Updated: {new Date(note.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl text-theme-primary mb-2">NO NOTES YET</h3>
            <p className="text-theme-secondary">Create your first note to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(Notes);
