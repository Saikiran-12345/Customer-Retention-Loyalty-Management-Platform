/**
 * Peer-to-Peer Loyalty Points Clearing & Fraud Risk Calculator
 */

export interface P2pTransferValidationResult {
  isValid: boolean;
  serviceFeeUsd: number;
  fraudRiskScore: number;
  message: string;
}

export function validateP2pPointsTransfer(
  transferAmountPoints: number,
  senderLoyaltyBalance: number,
  feePercentageRate: number = 0.05
): P2pTransferValidationResult {
  if (transferAmountPoints <= 0) {
    return { isValid: false, serviceFeeUsd: 0, fraudRiskScore: 0, message: 'Transfer points must be greater than 0.' };
  }

  if (senderLoyaltyBalance < transferAmountPoints) {
    return { isValid: false, serviceFeeUsd: 0, fraudRiskScore: 90, message: 'Insufficient points balance.' };
  }

  const serviceFeeUsd = Math.round((transferAmountPoints * 0.01 * feePercentageRate) * 100) / 100;
  const fraudRiskScore = transferAmountPoints > 10000 ? 65 : 12;

  return {
    isValid: true,
    serviceFeeUsd,
    fraudRiskScore,
    message: 'Peer-to-peer transfer validated and cleared.',
  };
}
