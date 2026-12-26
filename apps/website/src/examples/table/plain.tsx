import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@brifl/react";

export default function PlainTable() {
  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Plan</TableHead>
          <TableHead>Briefs</TableHead>
          <TableHead className="text-right">Price</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Free</TableCell>
          <TableCell>3</TableCell>
          <TableCell className="text-right">€0</TableCell>
        </TableRow>
        <TableRow selected>
          <TableCell>Team</TableCell>
          <TableCell>No limit</TableCell>
          <TableCell className="text-right">€12</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
