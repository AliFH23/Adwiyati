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

import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

function UserTable({ users, onChangeRole, onDelete }) {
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
            Registered Users
          </Typography>

          <Typography
            sx={{
              mt: 0.3,
              fontSize: 13,
              color: "text.secondary",
            }}
          >
            Manage user accounts and access roles.
          </Typography>
        </Box>

        <Chip
          icon={<PeopleRoundedIcon />}
          label={`${users.length} Users`}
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
            minWidth: 760,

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
              <TableCell>User Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => {
              const isAdmin =
                user.role === "admin";

              return (
                <TableRow
                  key={user.id}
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
                      {user.name}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        color: "text.secondary",
                      }}
                    >
                      {user.email}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={
                        isAdmin
                          ? "Admin"
                          : "User"
                      }
                      color={
                        isAdmin
                          ? "primary"
                          : "secondary"
                      }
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
                        variant="outlined"
                        startIcon={
                          <SwapHorizRoundedIcon />
                        }
                        onClick={() =>
                          onChangeRole(user.id)
                        }
                        sx={{
                          whiteSpace: "nowrap",
                        }}
                      >
                        Change Role
                      </Button>

                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        startIcon={
                          <DeleteOutlineRoundedIcon />
                        }
                        onClick={() =>
                          onDelete(user.id)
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

export default UserTable;

// done