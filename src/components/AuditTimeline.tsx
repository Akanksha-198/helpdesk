"use client";
import { Clock, CheckCircle, User } from "lucide-react";

interface AuditEvent {
  action: string;
  by: string;
  at: string;
  note?: string;
}

export default function AuditTimeline({ events }: { events: AuditEvent[] }) {
  return (
    <div className="p-4 border rounded-lg bg-white shadow">
      <h3 className="font-semibold text-lg mb-3">Audit Timeline</h3>
      <ul className="space-y-3">
        {events.map((e, idx) => (
          <li key={idx} className="flex items-start space-x-2">
            <Clock className="w-4 h-4 mt-1 text-gray-500" />
            <div>
              <p className="text-sm font-medium">{e.action}</p>
              <p className="text-xs text-gray-600">
                By {e.by} on {new Date(e.at).toLocaleString()}
              </p>
              {e.note && <p className="text-xs text-gray-800 mt-1">{e.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
