import type { Node, Alert, Log } from './types';
import { subDays, subHours, subMinutes } from 'date-fns';

const now = new Date('2025-06-25T12:00:00.000Z');

export const mockNodes: Node[] = [
  { id: 'FS-N001', location: { x: 10, y: 25 }, status: 'active', lastPing: subMinutes(now, 5).toISOString(), battery: 95, health: 'ok' },
  { id: 'FS-N002', location: { x: 50, y: 75 }, status: 'active', lastPing: subMinutes(now, 12).toISOString(), battery: 80, health: 'ok' },
  { id: 'FS-N003', location: { x: 80, y: 15 }, status: 'inactive', lastPing: subHours(now, 6).toISOString(), battery: 30, health: 'warning' },
  { id: 'FS-N004', location: { x: 120, y: 100 }, status: 'active', lastPing: subMinutes(now, 30).toISOString(), battery: 65, health: 'ok' },
  { id: 'FS-N005', location: { x: 200, y: 150 }, status: 'inactive', lastPing: subDays(now, 2).toISOString(), battery: 0, health: 'error' },
  { id: 'FS-N006', location: { x: 35, y: 180 }, status: 'active', lastPing: subMinutes(now, 2).toISOString(), battery: 15, health: 'warning' },
];

export const mockAlerts: Alert[] = [
  { id: 'A001', nodeId: 'FS-N001', timestamp: subMinutes(now, 15).toISOString(), severity: 'low' },
  { id: 'A002', nodeId: 'FS-N002', timestamp: subHours(now, 1).toISOString(), severity: 'medium', photoUrl: 'https://placehold.co/600x400.png' },
  { id: 'A003', nodeId: 'FS-N004', timestamp: subHours(now, 3).toISOString(), severity: 'high' },
  { id: 'A004', nodeId: 'FS-N001', timestamp: subDays(now, 1).toISOString(), severity: 'medium' },
  { id: 'A005', nodeId: 'FS-N003', timestamp: subDays(now, 1).toISOString(), severity: 'low' },
  { id: 'A006', nodeId: 'FS-N002', timestamp: subDays(now, 2).toISOString(), severity: 'high', photoUrl: 'https://placehold.co/600x400.png' },
  { id: 'A007', nodeId: 'FS-N006', timestamp: subMinutes(now, 5).toISOString(), severity: 'high' },
];

export const mockLogs: Log[] = [
    { id: 'L001', timestamp: subMinutes(now, 5).toISOString(), nodeId: 'FS-N006', eventType: 'alert', details: 'High severity alert triggered.' },
    { id: 'L002', timestamp: subMinutes(now, 15).toISOString(), nodeId: 'FS-N001', eventType: 'alert', details: 'Low severity alert triggered.' },
    { id: 'L003', timestamp: subMinutes(now, 20).toISOString(), eventType: 'system', details: 'System check completed successfully.' },
    { id: 'L004', timestamp: subHours(now, 1).toISOString(), nodeId: 'FS-N002', eventType: 'alert', details: 'Medium severity alert triggered.' },
    { id: 'L005', timestamp: subHours(now, 6).toISOString(), nodeId: 'FS-N003', eventType: 'disconnection', details: 'Node lost connection.' },
    { id: 'L006', timestamp: subHours(now, 7).toISOString(), nodeId: 'FS-N003', eventType: 'connection', details: 'Node re-established connection.' },
    { id: 'L007', timestamp: subDays(now, 2).toISOString(), nodeId: 'FS-N005', eventType: 'disconnection', details: 'Node offline. Battery depleted.' },
];
