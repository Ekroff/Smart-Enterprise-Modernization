# Smart Enterprise Modernization Platform - Dashboard Components

This directory contains the React components for the minimal modern dashboard implementation.

## Components

### 1. RouteCard.tsx
Displays a single route with its endpoint, legacy target, new target, and a traffic percentage slider.

Props:
- `route`: Route object containing id, endpoint, legacyTarget, newTarget, and trafficPercentage
- `onPercentageChange`: Callback function when the slider value changes

### 2. TrafficSlider.tsx
A reusable slider component for controlling traffic percentage.

Props:
- `value`: Current percentage value (0-100)
- `onChange`: Callback function when the value changes

### 3. MetricCard.tsx
Displays a metric with a title, value, and status indicator.

Props:
- `title`: Metric title
- `value`: Metric value
- `status`: Status indicator ('ok' or 'fail')

### 4. KillSwitch.tsx
A toggle switch for the kill switch functionality, positioned in the top-right corner.

Props:
- `isActive`: Current state of the kill switch
- `onToggle`: Callback function when the switch is toggled

### 5. MinimalDashboard.tsx
The main dashboard component that combines all the above components into a cohesive interface.

## Styling

All components use Tailwind CSS classes with:
- Dark theme (gray-900 background)
- Roboto font
- Consistent spacing (p-4, rounded-2xl, shadow-md)
- Responsive grid layouts

## Demo Files

### dashboard-demo.html
A static HTML demo using Tailwind CSS CDN that shows the dashboard without React.

### dashboard-styles.css
Pure CSS implementation of the dashboard styles for environments where Tailwind is not available.

### dashboard-demo-styles.html
A static HTML demo using the pure CSS styles.

## Usage

To use these components in a React application:

1. Ensure you have the required dependencies:
   ```bash
   npm install react react-dom
   ```

2. Import the components:
   ```tsx
   import { MinimalDashboard } from './MinimalDashboard';
   ```

3. Include the component in your JSX:
   ```tsx
   <MinimalDashboard />
   ```

Note: These components require a React environment with TypeScript support to function properly.