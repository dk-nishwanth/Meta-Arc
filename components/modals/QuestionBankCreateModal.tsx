import React from 'react';
import { FileUp } from 'lucide-react';
import Modal from '../Modal';

interface QuestionBankCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const QuestionBankCreateModal: React.FC<QuestionBankCreateModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Initialize Vault Engine">
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <input placeholder="Repository Name" className="w-full p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white" required />
          <div className="grid grid-cols-2 gap-4">
            <select className="p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black border border-white">
              <option>Phase Alpha</option>
              <option>Phase Beta</option>
            </select>
            <select className="p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black border border-white">
              <option>MCQ Engine</option>
              <option>Logic Flow</option>
            </select>
          </div>
          <div className="p-16 border-4 border-dashed border-gray-100 rounded-[3rem] flex flex-col items-center justify-center text-center hover:bg-gray-50/50 cursor-pointer transition-all group">
            <FileUp size={48} className="text-gray-200 group-hover:text-black mb-4 transition-all" />
            <p className="text-sm font-black text-gray-300 group-hover:text-black uppercase tracking-widest">Drop Excel Manifest</p>
          </div>
        </div>
        <button className="w-full py-8 bg-black text-[#d9ff66] rounded-[3rem] font-black text-xl shadow-2xl">Deploy Matrix</button>
      </form>
    </Modal>
  );
};

export default QuestionBankCreateModal;