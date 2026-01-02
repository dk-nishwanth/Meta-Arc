import React from 'react';
import { Download } from 'lucide-react';
import Modal from '../Modal';
import { Assignment, AssignmentResult } from '../../types';

interface AssignmentResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignment: Assignment | null;
  results: AssignmentResult[];
}

const AssignmentResultsModal: React.FC<AssignmentResultsModalProps> = ({ isOpen, onClose, assignment, results }) => {
  if (!assignment) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Validation Scores">
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-gray-50 p-6 rounded-[2.5rem] border border-white shadow-inner">
          <h4 className="font-black text-xl">Logic V1 Analytics</h4>
          <button className="px-6 py-2 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-widest flex items-center space-x-2">
            <Download size={14}/>
            <span>Export CSV</span>
          </button>
        </div>
        <div className="space-y-3">
          {results.map(res => (
            <div key={res.participantId} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-black">{res.participantName[0]}</div>
                <p className="font-bold">{res.participantName}</p>
              </div>
              <div className="flex items-center space-x-8">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${res.status === 'Submitted' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>{res.status}</span>
                <span className="text-xl font-black">{res.score === 0 ? '--' : res.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default AssignmentResultsModal;