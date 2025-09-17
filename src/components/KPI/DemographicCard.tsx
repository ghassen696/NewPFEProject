// src/components/ecommerce/DemographicCard.tsx
import { EmployeeKPI } from "../../types/kpi";

interface Props {
  data: EmployeeKPI;
}

export default function DemographicCard({ data }: Props) {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-4">Employee Details</h2>
      <ul className="space-y-2 text-sm">
        <li>
          <span className="font-medium">Employee:</span> {data.employee_id}
        </li>
        <li>
          <span className="font-medium">Status:</span> {data.employee_status}
        </li>
        <li>
          <span className="font-medium">Keystrokes:</span>{" "}
          {data.keystroke_events ?? 0}
        </li>
        <li>
          <span className="font-medium">Idle:</span>{" "}
          {(data.total_idle_seconds ?? 0) / 60} mins
        </li>
        <li>
          <span className="font-medium">Pauses:</span>{" "}
          {data.total_pause_minutes ?? 0} mins
        </li>
        <li>
          <span className="font-medium">Unique Apps:</span>{" "}
          {data.unique_applications ?? 0}
        </li>
        <li>
          <span className="font-medium">Characters Typed:</span>{" "}
          {data.total_characters_typed ?? 0}
        </li>
      </ul>
    </div>
  );
}
