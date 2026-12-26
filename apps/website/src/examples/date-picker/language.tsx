import { DatePicker } from "@brifl/react";

export default function TurkishDate() {
  return <DatePicker aria-label="Teslim tarihi" placeholder="Tarih seçin" locale="tr-TR" weekStartsOn={1} />;
}
