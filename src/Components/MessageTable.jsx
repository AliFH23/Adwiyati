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

function MessageTable({ messages, onApprove, onReject, onDelete }) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        p: 3,
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
      }}
    >
      <Typography variant="h6" fontWeight="900" mb={2}>
        Admin Messages Management
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Message</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {messages.map((message) => (
            <TableRow key={message.id}>
              <TableCell>{message.name}</TableCell>
              <TableCell>{message.email}</TableCell>
              <TableCell>{message.text}</TableCell>
              <TableCell>
                <Chip
                  label={message.status}
                  color={
                    message.status === "Approved"
                      ? "success"
                      : message.status === "Rejected"
                      ? "error"
                      : "warning"
                  }
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Button size="small" color="success" onClick={() => onApprove(message.id)}>
                  Approve
                </Button>
                <Button size="small" color="warning" onClick={() => onReject(message.id)}>
                  Reject
                </Button>
                <Button size="small" color="error" onClick={() => onDelete(message.id)}>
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

export default MessageTable;