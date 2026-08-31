import React from 'react';
import { CustomerRetentionProfile } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { ProgressBar } from '../../common/ProgressBar';
import { ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react';

export interface ChurnRiskFactorBreakdownModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CustomerRetentionProfile | null;
}

export const ChurnRiskFactorBreakdownModal: React.FC<ChurnRiskFactorBreakdownModalProps> = ({
  isOpen,
  onClose,
  profile,
}) => {
  if (!profile) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Churn Risk Factor Audit: ${profile.customerName}`}
      maxWidth="md"
      footer={
        <Button variant="primary" onClick={onClose}>
          Close Analysis
        </Button>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-slate-500">OVERALL RISK LEVEL:</span>
            <Badge variant={profile.churnRiskLevel === 'critical' ? 'danger' : 'warning'}>
              {profile.churnRiskLevel.toUpperCase()} ({profile.churnRiskScore}/100)
            </Badge>
          </div>
          <ProgressBar value={profile.churnRiskScore} variant={profile.churnRiskScore >= 70 ? 'danger' : 'warning'} />
        </div>

        <div>
          <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Identified Risk Indicators</h4>
          <div className="space-y-2">
            {profile.riskFactors.length === 0 ? (
              <p className="text-slate-400 text-center py-4">No critical risk factors detected.</p>
            ) : (
              profile.riskFactors.map((rf, idx) => (
                <div key={idx} className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg space-y-1">
                  <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                    <span>{rf.factor}</span>
                    <span className="text-rose-600">Weight: {Math.round(rf.weight * 100)}%</span>
                  </div>
                  <p className="text-slate-500">{rf.description}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-lg text-indigo-900 dark:text-indigo-200">
          <span className="font-bold block mb-0.5">Recommended Automated Strategy:</span>
          <p>{profile.suggestedAction}</p>
        </div>
      </div>
    </Modal>
  );
};
