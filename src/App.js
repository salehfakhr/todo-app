import "./App.css";
import TodoList from "./component/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./context/todosContext";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const theme = createTheme({
  typography: {
    fontFamily: ["Mogra"],
  },
});
const ititialTodos = [
  {
    id: uuidv4(),
    title: "Read a book",
    details: "Read 4 book in Month",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Read a book",
    details: "Read 4 book in Month",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Read a book",
    details: "Read 4 book in Month",
    isCompleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(ititialTodos);

  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#80cbc4",
          height: "100vh",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
