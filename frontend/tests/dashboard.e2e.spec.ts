import { test, expect } from '@playwright/test';

test.describe('Dashboard E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the dashboard
    await page.goto('http://localhost:3000');
  });

  test('should display dashboard title', async ({ page }) => {
    // Check that the dashboard title is visible
    await expect(page.getByText('Smart Enterprise Modernization Platform')).toBeVisible();
  });

  test('should display active routes table', async ({ page }) => {
    // Check that the active routes table is visible
    await expect(page.getByText('Active Routes')).toBeVisible();
    
    // Check that route columns are present
    await expect(page.getByText('Route')).toBeVisible();
    await expect(page.getByText('Legacy Service')).toBeVisible();
    await expect(page.getByText('New Service')).toBeVisible();
    await expect(page.getByText('Migration %')).toBeVisible();
  });

  test('should display migration control panel', async ({ page }) => {
    // Check that the migration control panel is visible
    await expect(page.getByText('Migration Control Panel')).toBeVisible();
    
    // Check that control buttons are present
    await expect(page.getByRole('button', { name: 'Apply Changes' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Shadow Mode' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset All' })).toBeVisible();
  });

  test('should display kill switch', async ({ page }) => {
    // Check that the kill switch is visible
    const killSwitch = page.locator('.kill-switch-container');
    await expect(killSwitch).toBeVisible();
    
    // Check that kill switch label is present
    await expect(page.getByText('Kill Switch OFF')).toBeVisible();
  });

  test('should display metrics cards', async ({ page }) => {
    // Check that metrics cards are visible
    await expect(page.getByText('Error %')).toBeVisible();
    await expect(page.getByText('Latency (ms)')).toBeVisible();
    await expect(page.getByText('Status')).toBeVisible();
    
    // Check that metric values are present
    await expect(page.getByText('2.4%')).toBeVisible();
    await expect(page.getByText('142')).toBeVisible();
    await expect(page.getByText('Operational')).toBeVisible();
  });

  test('should allow adjusting traffic percentage slider', async ({ page }) => {
    // Find the first slider in the routes table
    const slider = page.locator('input[type="range"]').first();
    
    // Check that slider is visible
    await expect(slider).toBeVisible();
    
    // Get initial value
    const initialValue = await slider.inputValue();
    
    // Drag the slider to 75%
    await slider.fill('75');
    
    // Verify the value changed
    const newValue = await slider.inputValue();
    expect(newValue).toBe('75');
    
    // Also check that the displayed percentage text updated
    await expect(page.getByText('75%')).toBeVisible();
  });

  test('should toggle kill switch', async ({ page }) => {
    // Find the kill switch toggle
    const killSwitchToggle = page.locator('.kill-switch-button');
    
    // Check initial state
    await expect(page.getByText('Kill Switch OFF')).toBeVisible();
    
    // Click the kill switch
    await killSwitchToggle.click();
    
    // Check that it toggled to ON
    await expect(page.getByText('Kill Switch ON')).toBeVisible();
    
    // Click again to toggle back
    await killSwitchToggle.click();
    
    // Check that it toggled back to OFF
    await expect(page.getByText('Kill Switch OFF')).toBeVisible();
  });

  test('should click migration control buttons', async ({ page }) => {
    // Test Apply Changes button
    const applyButton = page.getByRole('button', { name: 'Apply Changes' });
    await expect(applyButton).toBeVisible();
    await applyButton.click();
    
    // Test Shadow Mode button
    const shadowButton = page.getByRole('button', { name: 'Shadow Mode' });
    await expect(shadowButton).toBeVisible();
    await shadowButton.click();
    
    // Test Reset All button
    const resetButton = page.getByRole('button', { name: 'Reset All' });
    await expect(resetButton).toBeVisible();
    await resetButton.click();
  });
});