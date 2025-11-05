"use client"
import AddCharacteristicButton from "@/component/addCharacteristicButton";
import SourTypeOptions from "@/component/sourTypeOptions";

export default function CreateSourPage() {
  const characteristics = new Map<string, number | null>([
    ["Strongness", null]
  ])

  const onSaveCharacteristic = (characteristic: string, onSuccess: () => void, onFail: () => void) => {
    if (!characteristics.has(characteristic)) {
      onFail();
      return;
    }
    characteristics.set(characteristic, null);
    // TODO: Focus on characteristic
    onSuccess();
  }

  return (
    <div className="px-4 py-8">
      <h1 className="text-3xl font-bold text-left mb-6 text-gray-800">Create sour stats</h1>
      <form>
        <SourTypeOptions />
      </form>

      {[...characteristics].map(([key, val]) => (
        <li key={key}>
          {key}: {val}
        </li>
      ))}
      <AddCharacteristicButton onSave={onSaveCharacteristic} />

    </div>
  );
}