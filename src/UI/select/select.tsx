interface selectProps {
  value: string;
  onChange: (sortType: string) => void;
}

export const Select = ({ value, onChange }: selectProps) => {
  return (
    <select value={value} onChange={(e) => e.target.value}>
      <option>Сортировка по</option>
      <option value="title">По названию</option>
      <option value="ganre">По описанию</option>
    </select>
  );
};
