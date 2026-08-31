/**
 * Multi-Touch Campaign Revenue Attribution Model Calculator
 */

export interface MultiTouchSplitResult {
  firstTouchAttributedUsd: number;
  lastTouchAttributedUsd: number;
  middleTouchAttributedUsd: number;
}

export function calculateUShapedAttribution(
  orderTotalUsd: number,
  touchpointCount: number
): MultiTouchSplitResult {
  if (touchpointCount <= 1) {
    return {
      firstTouchAttributedUsd: orderTotalUsd,
      lastTouchAttributedUsd: orderTotalUsd,
      middleTouchAttributedUsd: 0,
    };
  }

  const firstTouch = Math.round((orderTotalUsd * 0.40) * 100) / 100;
  const lastTouch = Math.round((orderTotalUsd * 0.40) * 100) / 100;
  const middleTotal = Math.round((orderTotalUsd * 0.20) * 100) / 100;

  return {
    firstTouchAttributedUsd: firstTouch,
    lastTouchAttributedUsd: lastTouch,
    middleTouchAttributedUsd: middleTotal,
  };
}
