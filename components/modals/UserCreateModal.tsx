import React from 'react';
import Modal from '../Modal';

interface UserCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

const UserCreateModal: React.FC<UserCreateModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Node Enrollment">
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <input placeholder="Node Identity" className="w-full p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white" required />
          <input placeholder="Enterprise Signal (Email)" className="w-full p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white" required />
          <div className="flex space-x-4">
            <select className="flex-1 p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white">
              <option>Participant</option>
              <option>SME</option>
              <option>Admin</option>
            </select>
            <select className="flex-1 p-8 bg-gray-50 rounded-[2.5rem] outline-none text-base font-black shadow-inner border border-white">
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
        </div>
        <button className="w-full py-8 bg-black text-[#d9ff66] rounded-[3rem] font-black text-xl shadow-2xl hover:scale-[1.02] transition-all">Initialize Sequence</button>
      </form>
    </Modal>
  );
};

export default UserCreateModal;