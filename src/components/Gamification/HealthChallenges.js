// components/Gamification/HealthChallenges.js
import React, { useState } from 'react';
import './HealthChallenges.css';

const HealthChallenges = () => {
  const [challenges, setChallenges] = useState([
    {
      id: 1,
      title: '10K Steps Daily',
      description: 'Walk 10,000 steps every day for a week',
      progress: 85,
      reward: '🏆 Fitness Badge',
      active: true
    },
    {
      id: 2,
      title: 'Sleep Champion',
      description: 'Get 8+ hours of sleep for 5 consecutive nights',
      progress: 60,
      reward: '⭐ 500 Points',
      active: true
    },
    {
      id: 3,
      title: 'Hydration Hero',
      description: 'Drink 2L water daily for 30 days',
      progress: 45,
      reward: '💧 Hydration Badge',
      active: true
    }
  ]);

  const [points, setPoints] = useState(1250);
  const [level, setLevel] = useState(3);
  const [streak, setStreak] = useState(7);

  return (
    <div className="health-challenges">
      <div className="challenges-header">
        <div className="user-stats">
          <div className="stat">
            <span className="stat-value">{points}</span>
            <span className="stat-label">Points</span>
          </div>
          <div className="stat">
            <span className="stat-value">Level {level}</span>
            <span className="stat-label">Level</span>
          </div>
          <div className="stat">
            <span className="stat-value">{streak} 🔥</span>
            <span className="stat-label">Day Streak</span>
          </div>
        </div>
      </div>

      <div className="achievements">
        <h3>Recent Achievements</h3>
        <div className="achievements-grid">
          <div className="achievement">
            <div className="achievement-icon">🏃</div>
            <div className="achievement-info">
              <h5>Marathon Walker</h5>
              <p>Completed 100K steps</p>
              <span className="achievement-date">Today</span>
            </div>
          </div>
          <div className="achievement">
            <div className="achievement-icon">💊</div>
            <div className="achievement-info">
              <h5>Perfect Adherence</h5>
              <p>30 days of perfect medication</p>
              <span className="achievement-date">2 days ago</span>
            </div>
          </div>
        </div>
      </div>

      <div className="active-challenges">
        <h3>Active Challenges</h3>
        {challenges.map(challenge => (
          <div key={challenge.id} className="challenge-card">
            <div className="challenge-info">
              <h4>{challenge.title}</h4>
              <p>{challenge.description}</p>
              <span className="challenge-reward">Reward: {challenge.reward}</span>
            </div>
            <div className="challenge-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${challenge.progress}%` }}
                ></div>
              </div>
              <span className="progress-text">{challenge.progress}%</span>
              <button className="update-progress-btn">
                Update Progress
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="leaderboard">
        <h3>Friends Leaderboard</h3>
        <div className="leaderboard-list">
          <div className="leaderboard-item you">
            <span className="rank">#4</span>
            <span className="name">You</span>
            <span className="points">{points} pts</span>
          </div>
          <div className="leaderboard-item">
            <span className="rank">#1</span>
            <span className="name">Sarah M.</span>
            <span className="points">2450 pts</span>
          </div>
          <div className="leaderboard-item">
            <span className="rank">#2</span>
            <span className="name">John D.</span>
            <span className="points">2100 pts</span>
          </div>
        </div>
      </div>
    </div>
  );
};