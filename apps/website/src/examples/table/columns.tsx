import { ColumnList, type ColumnOption } from "@brifl/react";
import { useState } from "react";

const start: ColumnOption[] = [
  { id: "name", label: "Full Name", visible: true, locked: true },
  { id: "email", label: "Email Address", visible: true },
  { id: "title", label: "Title", visible: true },
  { id: "department", label: "Department", visible: false },
];

export default function LockableColumns() {
  const [columns, setColumns] = useState(start);
  return <ColumnList className="max-w-70" columns={columns} onColumnsChange={setColumns} lockable />;
}
