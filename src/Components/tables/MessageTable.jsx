import {
  Box,
  Button,
  Card,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

function MessageTable({
  messages,
  onApprove,
  onReject,
  onDelete,
}) {
  return (
    <Card
      sx={{
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: {
            xs: 2,
            sm: 2.5,
          },

          display: "flex",

          flexDirection: {
            xs: "column",
            sm: "row",
          },

          justifyContent: "space-between",

          alignItems: {
            xs: "flex-start",
            sm: "center",
          },

          gap: 1.5,

          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "text.primary",
            }}
          >
            User Messages
          </Typography>

          <Typography
            sx={{
              mt: 0.3,
              fontSize: 13,
              color: "text.secondary",
            }}
          >
            Review and manage feedback submitted by users.
          </Typography>
        </Box>

        <Chip
          icon={<MessageRoundedIcon />}
          label={`${messages.length} Messages`}
          color="primary"
          variant="outlined"
          size="small"
        />
      </Box>

      {/* Responsive Table */}
      <Box
        sx={{
          width: "100%",
          overflowX: "auto",
        }}
      >
        <Table
          sx={{
            minWidth: 980,

            "& .MuiTableCell-root": {
              px: {
                xs: 1.5,
                sm: 2,
              },
              py: 1.7,
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>

              <TableCell>Email</TableCell>

              <TableCell
                sx={{
                  minWidth: 260,
                }}
              >
                Message
              </TableCell>

              <TableCell>Status</TableCell>

              <TableCell align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {messages.map((message) => {
              const status = message.status || "Pending";

              const statusColor =
                status === "Approved"
                  ? "success"
                  : status === "Rejected"
                    ? "error"
                    : "warning";

              return (
                <TableRow
                  key={message.id}
                  hover
                  sx={{
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "text.primary",
                      }}
                    >
                      {message.name || "Unknown"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "text.secondary",
                      }}
                    >
                      {message.email || "No email"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        color: "text.primary",
                        lineHeight: 1.6,
                        maxWidth: 360,
                      }}
                    >
                      {message.text || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={status}
                      color={statusColor}
                      size="small"
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="flex-end"
                    >
                      <Button
                        size="small"
                        color="success"
                        variant="outlined"
                        startIcon={
                          <CheckCircleOutlineRoundedIcon />
                        }
                        onClick={() =>
                          onApprove(message.id)
                        }
                        disabled={status === "Approved"}
                        sx={{
                          whiteSpace: "nowrap",
                        }}
                      >
                        Approve
                      </Button>

                      <Button
                        size="small"
                        color="warning"
                        variant="outlined"
                        startIcon={<CancelOutlinedIcon />}
                        onClick={() =>
                          onReject(message.id)
                        }
                        disabled={status === "Rejected"}
                        sx={{
                          whiteSpace: "nowrap",
                        }}
                      >
                        Reject
                      </Button>

                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        startIcon={
                          <DeleteOutlineRoundedIcon />
                        }
                        onClick={() =>
                          onDelete(message.id)
                        }
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
}

export default MessageTable;