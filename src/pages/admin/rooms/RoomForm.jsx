import { useState } from 'react';
import InputError from '@/components/InputError';
import { ROOM_STATUSES, ROOM_TYPES } from '@/constants/rooms';
import { formatRupiah } from '@/lib/format';

const EMPTY = { room_number: '', room_type: '', price_per_night: '', facilities: [], status: 'Available' };
const fieldClass = 'border-x-0 border-t-0 border-b-gray-500 focus:ring-0 focus:border-b-black';

/**
 * Form bersama untuk Create & Update kamar.
 * Harga & fasilitas mengikuti preset tipe kamar (lihat constants/rooms.js).
 */
export default function RoomForm({ initialValues = EMPTY, onSubmit }) {
  const [data, setData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleTypeChange = (type) => {
    const preset = ROOM_TYPES[type];
    setData({
      ...data,
      room_type: type,
      facilities: preset?.facilities ?? [],
      price_per_night: preset?.price ?? '',
    });
  };

  const handleChange = (field, value) => setData({ ...data, [field]: value });

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      onSubmit({ ...data, price_per_night: parseInt(data.price_per_night, 10) });
    } catch (error) {
      setErrors({ room_number: error.message });
    }
  };

  return (
    <div className="w-full rounded bg-white p-8 px-20 max-sm:p-4 lg:w-[90%]">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="flex w-full flex-col">
          <label htmlFor="room_number">Room Number</label>
          <input
            type="text"
            id="room_number"
            className={`${fieldClass} h-8`}
            value={data.room_number}
            onChange={(e) => handleChange('room_number', e.target.value)}
            required
          />
          <InputError message={errors.room_number} />
        </div>

        <div className="flex w-full flex-col">
          <label htmlFor="room_type">Room Type</label>
          <select
            id="room_type"
            className={fieldClass}
            value={data.room_type}
            onChange={(e) => handleTypeChange(e.target.value)}
            required
          >
            <option value="" disabled>
              Select Room Type
            </option>
            {Object.entries(ROOM_TYPES).map(([value, room]) => (
              <option key={value} value={value}>
                {room.label}
              </option>
            ))}
          </select>
          <InputError message={errors.room_type} />
        </div>

        {data.room_type && (
          <>
            <div className="flex flex-col">
              <label>Price Per Night</label>
              <p>{formatRupiah(data.price_per_night)}</p>
              <InputError message={errors.price_per_night} />
            </div>

            <div className="flex flex-col">
              <label>Facilities</label>
              <ul className="mt-1 list-inside list-disc">
                {data.facilities.map((facility) => (
                  <li key={facility}>{facility}</li>
                ))}
              </ul>
            </div>
          </>
        )}

        <div className="flex flex-col">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            className={fieldClass}
            value={data.status}
            onChange={(e) => handleChange('status', e.target.value)}
            required
          >
            {ROOM_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <InputError message={errors.status} />
        </div>

        <div className="flex justify-center">
          <button type="submit" className="rounded bg-green-400 p-2 px-6 text-white">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
