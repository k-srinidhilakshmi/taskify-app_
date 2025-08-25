import React from 'react';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Typography,
  TablePagination,
  Tooltip,
  Select,
  MenuItem,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { Link } from 'react-router-dom';

function TaskList({ tasks, onDelete }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  // Filter state
  const [filters, setFilters] = React.useState({
    status: '',
    priority: '',
  });

  // View dialog state
  const [viewTask, setViewTask] = React.useState(null);

  const handleFilterChange = (field) => (event) => {
    setFilters((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
    setPage(0); // Reset page on filter change
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filters.status ? task.status === filters.status : true;
    const priorityMatch = filters.priority ? task.priority === filters.priority : true;
    return statusMatch && priorityMatch;
  });

  const emptyRows =
    rowsPerPage - Math.min(rowsPerPage, filteredTasks.length - page * rowsPerPage);

  const headerStyle = {
    fontWeight: '700',
    fontSize: '1rem',
    color: '#222',
    userSelect: 'none',
  };

  const menuProps = {
    PaperProps: {
      style: {
        maxHeight: 200,
        width: 180,
      },
    },
  };

  const openViewDialog = (task) => {
    setViewTask(task);
  };

  const closeViewDialog = () => {
    setViewTask(null);
  };

  if (!tasks.length)
    return (
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography variant="body1">No tasks found.</Typography>
      </Paper>
    );

  return (
    <>
      <Paper sx={{ mt: 2 }}>
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ borderBottom: 'none' }}>
                <TableCell sx={{ ...headerStyle, borderBottom: 'none' }}>Title</TableCell>
                <TableCell sx={{ ...headerStyle, borderBottom: 'none' }}>Description</TableCell>

                {/* Priority Header + dropdown inline */}
                <TableCell
                  sx={{
                    ...headerStyle,
                    borderBottom: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    whiteSpace: 'nowrap',
                    gap: 1,
                    minWidth: 140,
                  }}
                >
                  Priority
                  <Select
                    value={filters.priority}
                    onChange={handleFilterChange('priority')}
                    displayEmpty
                    variant="standard"
                    sx={{
                      minWidth: 90,
                      '.MuiSelect-select': {
                        paddingRight: '24px',
                        fontSize: '1rem',
                        fontWeight: 500,
                        color: filters.priority ? '#000' : '#666',
                      },
                      '&:before, &:after': { borderBottom: 'none' },
                      '.MuiSelect-icon': {
                        right: 4,
                        color: '#888',
                      },
                      height: 32,
                    }}
                    MenuProps={menuProps}
                    inputProps={{ 'aria-label': 'Priority filter' }}
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="Low">Low</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="High">High</MenuItem>
                  </Select>
                </TableCell>

                <TableCell sx={{ ...headerStyle, borderBottom: 'none', minWidth: 120 }}>
                  Due Date
                </TableCell>

                {/* Status Header + dropdown inline */}
                <TableCell
                  sx={{
                    ...headerStyle,
                    borderBottom: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    whiteSpace: 'nowrap',
                    gap: 1,
                    minWidth: 140,
                  }}
                >
                  Status
                  <Select
                    value={filters.status}
                    onChange={handleFilterChange('status')}
                    displayEmpty
                    variant="standard"
                    sx={{
                      minWidth: 90,
                      '.MuiSelect-select': {
                        paddingRight: '24px',
                        fontSize: '1rem',
                        fontWeight: 500,
                        color: filters.status ? '#000' : '#666',
                      },
                      '&:before, &:after': { borderBottom: 'none' },
                      '.MuiSelect-icon': {
                        right: 4,
                        color: '#888',
                      },
                      height: 32,
                    }}
                    MenuProps={menuProps}
                    inputProps={{ 'aria-label': 'Status filter' }}
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                  </Select>
                </TableCell>

                <TableCell align="right" sx={{ ...headerStyle, borderBottom: 'none' }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredTasks
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((t) => (
                  <TableRow key={t._id}>
                    <TableCell>{t.title}</TableCell>
                    <TableCell>{t.description || ''}</TableCell>
                    <TableCell>{t.priority}</TableCell>
                    <TableCell>
                      {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : ''}
                    </TableCell>
                    <TableCell>{t.status}</TableCell>
                    <TableCell align="right">
                      <Tooltip title="View">
                        <Button
                          color="info"
                          variant="outlined"
                          size="small"
                          sx={{ mr: 1 }}
                          onClick={() => openViewDialog(t)}
                        >
                          View
                        </Button>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <Button
                          component={Link}
                          to={`/tasks/${t._id}`}
                          color="primary"
                          variant="outlined"
                          size="small"
                          sx={{ mr: 1 }}
                        >
                          Edit
                        </Button>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <Button
                          color="error"
                          variant="outlined"
                          size="small"
                          onClick={() => onDelete(t._id)}
                        >
                          Delete
                        </Button>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredTasks.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* View Dialog */}
      <Dialog open={!!viewTask} onClose={closeViewDialog} maxWidth="sm" fullWidth>
        <DialogTitle>View Task</DialogTitle>
        <DialogContent dividers>
          {viewTask && (
            <Box
              component="form"
              sx={{
                '& .MuiTextField-root': { mb: 2 },
              }}
              noValidate
              autoComplete="off"
            >
              <TextField
                label="Title"
                fullWidth
                value={viewTask.title}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
              <TextField
                label="Description"
                fullWidth
                multiline
                minRows={3}
                value={viewTask.description || ''}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
              <TextField
                label="Priority"
                fullWidth
                value={viewTask.priority}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
              <TextField
                label="Due Date"
                fullWidth
                value={viewTask.dueDate ? new Date(viewTask.dueDate).toLocaleDateString() : ''}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
              <TextField
                label="Status"
                fullWidth
                value={viewTask.status}
                InputProps={{ readOnly: true }}
                variant="outlined"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeViewDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TaskList;








