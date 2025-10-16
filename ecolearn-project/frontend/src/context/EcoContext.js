// src/context/EcoContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const EcoContext = createContext();

const initialState = {
  user: null,
  ecoPoints: 0,
  level: 1,
  badges: [],
  challenges: [],
  lessons: [],
  leaderboard: [],
  analytics: {}
};

function ecoReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'UPDATE_POINTS':
      return { ...state, ecoPoints: state.ecoPoints + action.payload };
    case 'ADD_BADGE':
      return { ...state, badges: [...state.badges, action.payload] };
    case 'SET_CHALLENGES':
      return { ...state, challenges: action.payload };
    case 'SET_LEADERBOARD':
      return { ...state, leaderboard: action.payload };
    case 'SET_ANALYTICS':
      return { ...state, analytics: action.payload };
    default:
      return state;
  }
}

export function EcoProvider({ children }) {
  const [state, dispatch] = useReducer(ecoReducer, initialState);

  useEffect(() => {
    // Fetch initial data
    fetchUserData();
    fetchChallenges();
    fetchLeaderboard();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await axios.get('/api/user/profile');
      dispatch({ type: 'SET_USER', payload: response.data });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const fetchChallenges = async () => {
    try {
      const response = await axios.get('/api/challenges');
      dispatch({ type: 'SET_CHALLENGES', payload: response.data });
    } catch (error) {
      console.error('Error fetching challenges:', error);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get('/api/leaderboard');
      dispatch({ type: 'SET_LEADERBOARD', payload: response.data });
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const completeChallenge = async (challengeId) => {
    try {
      const response = await axios.post('/api/challenges/complete', { challengeId });
      dispatch({ type: 'UPDATE_POINTS', payload: response.data.pointsEarned });
      if (response.data.newBadge) {
        dispatch({ type: 'ADD_BADGE', payload: response.data.newBadge });
      }
    } catch (error) {
      console.error('Error completing challenge:', error);
    }
  };

  return (
    <EcoContext.Provider value={{ state, dispatch, completeChallenge }}>
      {children}
    </EcoContext.Provider>
  );
}

export const useEco = () => useContext(EcoContext);
