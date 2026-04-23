import * as React from "react";
import Container from "@mui/material/Container";
import { yellow } from "@mui/material/colors";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

// Others
import { useState, useEffect, useContext } from "react";
import { TodosContext } from "../context/todosContext";

// Others
import AddIcon from "@mui/icons-material/Add";
import { v4 as uuidv4 } from "uuid";

import TextField from "@mui/material/TextField";

// Components

import Todo from "./Todo.js";

//====== components ======

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);

  const [titleInpout, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  // filteration arrays

  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });
  let todosToBeRendered = todos;

  if (displayedTodosType === "done") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "notYet") {
    todosToBeRendered = notCompletedTodos;
  }
  const todosJsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInpout,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }
  // const storageTodos = JSON.parse(localStorage.getItem("todos"));
  // setTodos(storageTodos);
  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275, maxHeight: "80vh", overflow: "scroll" }}>
        <CardContent>
          <Typography gutterBottom variant="h2">
            My Mission
          </Typography>
          <Divider />
          {/* filter Button  */}
          <ToggleButtonGroup
            style={{ marginTop: "30px" }}
            color="primary"
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="Platform"
          >
            <ToggleButton
              style={{ color: "black", fontSize: "20px" }}
              value="all"
            >
              All
            </ToggleButton>
            <ToggleButton
              style={{ color: "green", fontSize: "15px" }}
              value="done"
            >
              Done
            </ToggleButton>
            <ToggleButton
              style={{ color: yellow[700], fontSize: "15px" }}
              value="notYet"
            >
              Not Yet
            </ToggleButton>
          </ToggleButtonGroup>
          {/* ======= Filter Button */}
          {/* Todo */}
          {todosJsx}

          {/* ====== Todo  ======== */}

          {/* INPUT + ADD BUTTON  */}
          <Grid container sx={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={8}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                marginTop: "10px",
              }}
            >
              <TextField
                sx={{ width: "100%" }}
                id="standard-multiline-flexible"
                rows={1}
                variant="standard"
                placeholder="Title Of Your Mission"
                value={titleInpout}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
              />
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                variant="contained"
                sx={{ width: "100%", background: "#40c4ff" }}
                endIcon={<AddIcon />}
                disabled={titleInpout.length == 0}
              >
                Add
              </Button>
            </Grid>
          </Grid>
          {/* ====== INPUT + ADD BUTTON  ======== */}
        </CardContent>
      </Card>
    </Container>
  );
}
