import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import './Profile.css';

const Profile = () => {
  const [profile, setProfile] = useState({
    username: '',
    email: '',
    avatar: ''
  });

  const [loading, setLoading] = useState(true);

  // Fetch profile data from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error('Error fetching profile:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(profile)
      });
      const data = await res.json();
      setProfile(data);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Error updating profile:', err.message);
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <DashboardLayout title="My Profile">
      <form className="profile-form" onSubmit={handleUpdate}>
        <input
          name="username"
          placeholder="Username"
          value={profile.username}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
        />
        <input
          name="avatar"
          placeholder="Avatar URL"
          value={profile.avatar}
          onChange={handleChange}
        />
        {profile.avatar && (
          <img src={profile.avatar} alt="Avatar" className="profile-avatar" />
        )}
        <button type="submit">Update Profile</button>
      </form>
    </DashboardLayout>
  );
};

export default Profile;
