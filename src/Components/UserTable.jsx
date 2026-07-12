import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  Typography,
} from "@mui/material";

function UserTable({ users, onChangeRole, onDelete }) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        p: 3,
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
      }}
    >
      <Typography variant="h6" fontWeight="900" mb={2}>
        Users Management
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>User Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Chip
                  label={user.role}
                  color={user.role === "admin" ? "primary" : "secondary"}
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Button size="small" onClick={() => onChangeRole(user.id)}>
                  Change Role
                </Button>
                <Button size="small" color="error" onClick={() => onDelete(user.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

export default UserTable;