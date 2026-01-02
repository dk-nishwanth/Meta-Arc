import React from 'react';
import Modal from '../Modal';
import { User } from '../../types';

interface BatchCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  users: User[];
}

const BatchCreateModal: React.FC<BatchCreateModalProps> = ({ isOpen, onClose, onSubmit, users }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Cluster Flow">
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <input placeholder="Cluster Identifier (Name)" className="w-full p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white" required />
          <div className="grid grid-cols-2 gap-4">
            <input type="date" className="p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black border border-white" />
            <input placeholder="Sequence Duration (Days)" type="number" className="p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black border border-white" />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase text-gray-400 pl-4">Synchronize Nodes</label>
            <div className="grid grid-cols-2 gap-2">
              {users.map(u => (
                <div key={u.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl border border-white">
                  <input type="checkbox" />
                  <span className="text-xs font-bold">{u.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <button className="w-full py-8 bg-black text-[#d9ff66] rounded-[3rem] font-black text-xl shadow-2xl">Start Sequence</button>
      </form>
    </Modal>
  );
};

export default BatchCreateModal;