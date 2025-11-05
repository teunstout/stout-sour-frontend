export default function SourTypeOptions() {
    const sourTypes = [
        { value: 'lemon', label: 'Lemon Sour' },
        { value: 'yuzu', label: 'Yuzu Sour' },
        { value: 'melon', label: 'Melon Sour' }
    ];

    return (
        <>
            <label htmlFor="sourType" className="block text-sm font-medium text-gray-700 mb-2">
                Sour type
            </label>
            <select
                id="sourType"
                name="sourType"
                className="block w-full rounded border border-gray-300 py-2 px-4 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6 bg-white appearance-none cursor-pointer"
>
                {sourTypes.map(type => (
                    <option key={type.value} value={type.value} className="py-2">
                        {type.label}
                    </option>
                ))}
            </select>
        </>
    );
}