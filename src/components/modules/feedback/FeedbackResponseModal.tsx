import React, { useState } from 'react';
import { CustomerFeedback } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { feedbackService } from '../../../services/feedbackService';
import { loyaltyService } from '../../../services/loyaltyService';
import { useNotifications } from '../../../hooks';
import { MessageSquare, Award } from 'lucide-react';

export interface FeedbackResponseModalProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: CustomerFeedback | null;
  onResolved?: () => void;
}

export const FeedbackResponseModal: React.FC<FeedbackResponseModalProps> = ({
  isOpen,
  onClose,
  feedback,
  onResolved,
}) => {
  const { addToast } = useNotifications();
  const [responseNote, setResponseNote] = useState('');
  const [awardBonusPoints, setAwardBonusPoints] = useState(150);

  if (!feedback) return null;

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    feedbackService.update(feedback.id, {
      status: 'resolved',
      responseNote,
    });

    if (awardBonusPoints > 0) {
      loyaltyService.addPointsTransaction(
        feedback.customerId,
        awardBonusPoints,
        'feedback_bonus',
        `Bonus points awarded for feedback resolution`
      );
    }

    addToast('success', 'Feedback Resolved', `Marked feedback from ${feedback.customerName} as resolved.`);
    if (onResolved) onResolved();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Address Customer Feedback: ${feedback.customerName}`}
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleResolve}>
            Resolve & Send Response
          </Button>
        </>
      }
    >
      <form onSubmit={handleResolve} className="space-y-3 text-xs">
        <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
          <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Customer Comment:</span>
          <p className="italic text-slate-600 dark:text-slate-400">"{feedback.comments}"</p>
        </div>

        <Input
          label="Internal Resolution Response Note"
          value={responseNote}
          onChange={e => setResponseNote(e.target.value)}
          required
          placeholder="Document steps taken to resolve feedback..."
        />

        <Input
          label="Grant Apology / Goodwill Bonus Points"
          type="number"
          value={awardBonusPoints}
          onChange={e => setAwardBonusPoints(Number(e.target.value))}
        />
      </form>
    </Modal>
  );
};
