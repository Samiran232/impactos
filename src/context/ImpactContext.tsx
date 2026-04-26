"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type RequestStatus = 'pending' | 'in-progress' | 'resolved';

export interface EmergencyRequest {
  id: string;
  location: string;
  family_size: number;
  issue: string;
  urgency: number; // 0-100
  impact: number;
  neglect: number;
  status: RequestStatus;
  timestamp: string;
  assignedTo?: string; // Volunteer ID
  rawInput?: string;
  whyUrgency?: string;
}

export interface Volunteer {
  id: string;
  name: string;
  role: string;
  location: string;
  distance: string;
  status: 'available' | 'busy';
  skills: string[];
  whyAssigned?: string;
}

export type UserRole = 'admin' | 'volunteer' | 'victim' | null;

interface ImpactContextType {
  requests: EmergencyRequest[];
  volunteers: Volunteer[];
  userRole: UserRole;
  addRequest: (request: Omit<EmergencyRequest, 'id' | 'timestamp' | 'status'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus, volunteerId?: string) => void;
  setRole: (role: UserRole) => void;
  resolveTask: (requestId: string, notes: string, photo: boolean) => void;
}

const ImpactContext = createContext<ImpactContextType | undefined>(undefined);

export const ImpactProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [requests, setRequests] = useState<EmergencyRequest[]>([
    {
      id: '1',
      location: 'Sector 4, Block C',
      family_size: 5,
      issue: 'Food Shortage',
      urgency: 92,
      impact: 85,
      neglect: 78,
      status: 'pending',
      timestamp: new Date().toISOString(),
      whyUrgency: "Critical life-sustaining resource (food) missing for 2 days."
    },
    {
      id: '2',
      location: 'Slum A, Zone 2',
      family_size: 3,
      issue: 'Medical Emergency',
      urgency: 88,
      impact: 70,
      neglect: 45,
      status: 'pending',
      timestamp: new Date().toISOString(),
      whyUrgency: "Elderly individual with breathing difficulties."
    }
  ]);

  const [volunteers, setVolunteers] = useState<Volunteer[]>([
    { id: 'v1', name: 'Rahul Sharma', role: 'Medic', location: '1.2km away', distance: '1.2km', status: 'available', skills: ['Medical', 'First Aid'] },
    { id: 'v2', name: 'Priya Mani', role: 'Logistic Expert', location: '0.5km away', distance: '0.5km', status: 'available', skills: ['Transport', 'Food Distribution'] },
    { id: 'v3', name: 'Amit Kumar', role: 'General Volunteer', location: '2.1km away', distance: '2.1km', status: 'available', skills: ['General Assistance'] },
  ]);

  const [userRole, setUserRole] = useState<UserRole>(null);

  const addRequest = (request: Omit<EmergencyRequest, 'id' | 'timestamp' | 'status'>) => {
    const newRequest: EmergencyRequest = {
      ...request,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus, volunteerId?: string) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status, assignedTo: volunteerId } : req
    ));
    
    if (volunteerId) {
      setVolunteers(prev => prev.map(vol => 
        vol.id === volunteerId ? { ...vol, status: status === 'resolved' ? 'available' : 'busy' } : vol
      ));
    }
  };

  const resolveTask = (requestId: string, notes: string, photo: boolean) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'resolved' as RequestStatus } : req
    ));
    // In a real app, we'd store the notes and photo too
  };

  const setRole = (role: UserRole) => {
    setUserRole(role);
  };

  return (
    <ImpactContext.Provider value={{ 
      requests, 
      volunteers, 
      userRole, 
      addRequest, 
      updateRequestStatus, 
      setRole,
      resolveTask
    }}>
      {children}
    </ImpactContext.Provider>
  );
};

export const useImpact = () => {
  const context = useContext(ImpactContext);
  if (context === undefined) {
    throw new Error('useImpact must be used within an ImpactProvider');
  }
  return context;
};
