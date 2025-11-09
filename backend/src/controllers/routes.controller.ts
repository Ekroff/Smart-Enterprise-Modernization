import { Request, Response } from 'express';
import { RouteRule } from '../models/RouteRule';

// POST /api/routes - Add/Update route rule
export const addOrUpdateRoute = async (req: Request, res: Response) => {
  try {
    const { endpoint, legacy_target, new_target, percent, status } = req.body;

    // Validate required fields
    if (!endpoint || !legacy_target || !new_target || percent === undefined) {
      return res.status(400).json({ 
        error: 'Missing required fields: endpoint, legacy_target, new_target, percent' 
      });
    }

    // Check if route already exists
    const existingRoute = await RouteRule.findOne({ where: { endpoint } });
    
    if (existingRoute) {
      // Update existing route
      await existingRoute.update({
        legacy_target,
        new_target,
        percent,
        status: status || 'active'
      });
      return res.json(existingRoute);
    } else {
      // Create new route
      const newRoute = await RouteRule.create({
        endpoint,
        legacy_target,
        new_target,
        percent,
        status: status || 'active'
      });
      return res.status(201).json(newRoute);
    }
  } catch (error) {
    console.error('Error adding/updating route:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/routes - List all active routes
export const listRoutes = async (req: Request, res: Response) => {
  try {
    const routes = await RouteRule.findAll({
      where: { status: 'active' }
    });
    return res.json(routes);
  } catch (error) {
    console.error('Error fetching routes:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/rollback - Roll back all routes to legacy
export const rollbackRoutes = async (req: Request, res: Response) => {
  try {
    await RouteRule.update(
      { percent: 0, status: 'rollback' },
      { where: {} }
    );
    return res.json({ message: 'All routes rolled back to legacy' });
  } catch (error) {
    console.error('Error rolling back routes:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// POST /api/shadow-toggle - Enable/disable shadow mode
let shadowModeEnabled = false;

export const toggleShadowMode = async (req: Request, res: Response) => {
  try {
    const { enabled } = req.body;
    
    if (enabled !== undefined) {
      shadowModeEnabled = enabled;
    } else {
      shadowModeEnabled = !shadowModeEnabled;
    }
    
    return res.json({ 
      message: `Shadow mode ${shadowModeEnabled ? 'enabled' : 'disabled'}`,
      shadowModeEnabled 
    });
  } catch (error) {
    console.error('Error toggling shadow mode:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/metrics - Return dummy metrics
export const getMetrics = async (req: Request, res: Response) => {
  try {
    // Dummy metrics data
    const metrics = {
      error_percentage: 2.4,
      latency_ms: 142,
      status: 'operational'
    };
    return res.json(metrics);
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};