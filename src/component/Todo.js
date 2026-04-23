import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { red } from "@mui/material/colors";
import EditIcon from "@mui/icons-material/Edit";
import { useContext, useState } from "react";
import { TodosContext } from "../context/todosContext";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { stringify } from "uuid";

export default function Todo({ todo, handleCheck }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editTodo, setEditTodo] = useState(todo);

  const { todos, setTodos } = useContext(TodosContext);
  // Event Handler
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, isCompleted: !t.isCompleted };
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => {
      return t.id !== todo.id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleEditDialogClose() {
    setShowEditDialog(false);
  }
  function handleEditConfirm() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return {
          ...t,
          title: editTodo.title,
          details: editTodo.details,
        };
      }
      return t;
    });
    setTodos(updatedTodos);
    setShowEditDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleEditClick() {
    setEditTodo(todo);
    setShowEditDialog(true);
  }
  // ===== Event  Handler ========//
  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        onClose={handleDeleteDialogClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">{"Confirm Delete"}</DialogTitle>
        <DialogContent>
          <DialogContentText
            sx={{ fontSize: "25px" }}
            id="alert-dialog-description"
          >
            "Are you sure you want to delete this task?"
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            autoFocus
            sx={{ color: "black" }}
            onClick={handleDeleteDialogClose}
          >
            Disagree
          </Button>
          <Button
            sx={{
              color: red[500],
            }}
            onClick={handleDeleteConfirm}
          >
            Agree
          </Button>
        </DialogActions>
      </Dialog>
      {/* ==== Delete Dialog ==== */}

      {/* Update Dialog */}
      <Dialog
        onClose={handleEditDialogClose}
        open={showEditDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">{"Update Task"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            label="Title"
            fullWidth
            variant="standard"
            value={editTodo.title}
            onChange={(e) => {
              setEditTodo({ ...editTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            label="Details"
            fullWidth
            variant="standard"
            value={editTodo.details}
            onChange={(e) => {
              setEditTodo({ ...editTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            autoFocus
            sx={{ color: "black" }}
            onClick={handleEditDialogClose}
          >
            Cancel
          </Button>
          <Button onClick={handleEditConfirm}>Save</Button>
        </DialogActions>
      </Dialog>
      {/* ==== Update Dialog ==== */}
      <Card
        sx={{
          minWidth: 275,
          background: "#8c9dff",
          marginTop: 5,
          color: "white",
          transition: "0.3s",
          "&:hover": {
            paddingBottom: "20px",
            paddingTop: "20px",
            boxShadow: "0px 7px 7px rgba(0,0,0,0.4)",
          },
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                gutterBottom
                variant="h5"
                sx={{
                  textAlign: "left",
                  textDecoration: todo.isCompleted ? "line-through" : "",
                }}
              >
                {todo.title}
              </Typography>
              <Typography gutterBottom variant="h6" sx={{ textAlign: "left" }}>
                {todo.details}
              </Typography>
            </Grid>
            {/* Icon Button */}
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* ==== Check Icon ==== */}

              <IconButton
                onClick={() => {
                  handleCheckClick();
                }}
                aria-label="delete"
                sx={{
                  color: todo.isCompleted ? "white" : "#4caf4faf",
                  backgroundColor: todo.isCompleted ? "#4caf4faf" : "white",
                  border: "2px solid #4caf4faf",
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: "white",
                    boxShadow: "0px 7px 7px rgba(0,0,0,0.4)",
                  },
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* ==== Check Icon ==== */}

              <IconButton
                sx={{
                  color: "#1976d2",
                  backgroundColor: "white",
                  border: "2px solid #1976d2",
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: "#c5c5c5",
                    boxShadow: "0px 7px 7px rgba(0,0,0,0.4)",
                  },
                }}
                onClick={handleEditClick}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: red[500],
                  backgroundColor: "white",
                  border: `2px solid ${red[500]}`,
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: "#c5c5c5",
                    boxShadow: "0px 7px 7px rgba(0,0,0,0.4)",
                  },
                }}
                onClick={handleDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
            {/*======= Icons Button ======  */}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
