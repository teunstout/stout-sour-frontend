"use client"
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

type AddCharacteristicButtonProps = {
  onSave: (characteristic: string, onSuccess: () => void, onFail: () => void) => void;
};

export default function AddCharacteristicButton({ onSave }: AddCharacteristicButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [value, setValue] = useState('');

  const handleSave = () => onSave(
    value.trim(),
    () => {
      setValue('');
      setIsAdding(false);
    },
    () => {
      // TODO: Make border red or something
    }
  );

  const handleCancel = () => {
    setValue('');
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-all duration-200 hover:scale-105 active:scale-95"
      >
        Characteristic
      </button>
    )
  }

  const hasValue = value.trim().length > 0;

  return (
    <div className="relative inline-block animate-in fade-in slide-in-from-top-2 duration-200">
      <input
        type="text"
        placeholder="Characteristic name"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSave();
          if (e.key === 'Escape') handleCancel();
        }}
        className="border border-gray-300 rounded py-2 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        autoFocus
      />
      <button
        onClick={hasValue ? handleSave : handleCancel}
        className={`absolute right-0 top-0 h-full 
          ${hasValue ? 'bg-blue-400 hover:bg-blue-500' : 'bg-red-400 hover:bg-red-500'} 
          text-white flex items-center justify-center w-10 rounded-r border border-l-0 border-gray-300 transition-all duration-300 ease-in-out`}
      >
        <div className={`transition-all duration-300 ${hasValue ? 'rotate-0 scale-100' : 'rotate-0 scale-100'}`}>
          {hasValue
            ? <CheckIcon className="h-5 w-5 animate-in zoom-in duration-200" />
            : <XMarkIcon className="h-5 w-5 animate-in zoom-in duration-200" />
          }
        </div>
      </button>
    </div>
  )
}