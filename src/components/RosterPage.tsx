import React, { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Athlete {
  id: string;
  name: string;
  sport: string;
  position: string;
  year: string;
}

export function RosterPage() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    position: '',
    year: '',
  });

  useEffect(() => {
    loadRoster();
  }, []);

  const loadRoster = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-05a8fd00/roster`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to load roster');
      }

      const data = await response.json();
      setAthletes(data.athletes || []);
    } catch (err) {
      console.error('Error loading roster:', err);
      setError('Failed to load roster');
    } finally {
      setLoading(false);
    }
  };

  const addAthlete = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.sport.trim()) {
      setError('Please fill in at least name and sport');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-05a8fd00/roster`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Add athlete error:', errorText);
        throw new Error('Failed to add athlete');
      }

      setFormData({ name: '', sport: '', position: '', year: '' });
      setShowForm(false);
      await loadRoster();
    } catch (err) {
      console.error('Error adding athlete:', err);
      setError('Failed to add athlete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1>Team Roster</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-electric-mint text-slate px-6 py-3 rounded-lg uppercase hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <span className="material-symbols-rounded">add</span>
          Add Athlete
        </button>
      </div>

      {error && (
        <div className="bg-penn-red text-white px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
          <span className="material-symbols-rounded">error</span>
          <span>{error}</span>
        </div>
      )}

      {/* Add Athlete Form */}
      {showForm && (
        <form onSubmit={addAthlete} className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="mb-4">Add New Athlete</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="name" className="block mb-2">Name*</label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint"
                placeholder="Full name"
              />
            </div>
            <div>
              <label htmlFor="sport" className="block mb-2">Sport*</label>
              <input
                id="sport"
                type="text"
                value={formData.sport}
                onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint"
                placeholder="e.g., Baseball, Soccer"
              />
            </div>
            <div>
              <label htmlFor="position" className="block mb-2">Position</label>
              <input
                id="position"
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint"
                placeholder="e.g., Pitcher, Forward"
              />
            </div>
            <div>
              <label htmlFor="year" className="block mb-2">Year</label>
              <input
                id="year"
                type="text"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="w-full px-4 py-2 border border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-mint"
                placeholder="e.g., Freshman, Junior"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-electric-mint text-slate px-6 py-3 rounded-lg uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Athlete'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="border-2 border-penn-blue text-penn-blue px-6 py-3 rounded-lg uppercase hover:bg-penn-blue hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Roster Table */}
      {loading && !showForm ? (
        <p className="text-zinc">Loading roster...</p>
      ) : athletes.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <span className="material-symbols-rounded text-gray text-6xl mb-4">group_off</span>
          <p className="text-zinc">No athletes in the roster yet. Add your first athlete above!</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-penn-blue text-white">
              <tr>
                <th className="px-6 py-4 text-left uppercase">Name</th>
                <th className="px-6 py-4 text-left uppercase">Sport</th>
                <th className="px-6 py-4 text-left uppercase">Position</th>
                <th className="px-6 py-4 text-left uppercase">Year</th>
              </tr>
            </thead>
            <tbody>
              {athletes.map((athlete, index) => (
                <tr
                  key={athlete.id}
                  className={index % 2 === 0 ? 'bg-off-white' : 'bg-white'}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-rounded text-penn-blue">person</span>
                      {athlete.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">{athlete.sport}</td>
                  <td className="px-6 py-4">{athlete.position || '—'}</td>
                  <td className="px-6 py-4">{athlete.year || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
