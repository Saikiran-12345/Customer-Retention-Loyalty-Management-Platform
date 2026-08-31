import { describe, it, expect, beforeEach } from 'vitest';
import { rfmSegmentationService } from '../services/rfmSegmentationService';

describe('RFM Segmentation Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('runs RFM matrix analysis across initial demo customer dataset', () => {
    const analysis = rfmSegmentationService.getAnalysis();
    expect(analysis.scores.length).toBeGreaterThan(0);
    expect(analysis.matrixCells.length).toBe(25); // 5x5 grid
  });
});
