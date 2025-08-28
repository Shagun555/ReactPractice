import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { Modal, Button, Form } from "react-bootstrap";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [tasklist, setTaskList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(null);
  const [updatedValue, setUpdatedValue] = useState("");

  useEffect(() => {
    const prevTasks = JSON.parse(localStorage.getItem("todolist"));
    if (prevTasks) {
      setTaskList(prevTasks);
    }
  }, []);

  useEffect(() => {
    const prevTasks = JSON.parse(localStorage.getItem("todolist"));
    if (prevTasks !== null && tasklist.length > 0)
      localStorage.setItem("todolist", JSON.stringify(tasklist));
  }, [tasklist]);

  const formik = useFormik({
    initialValues: {
      task: "",
    },
    onSubmit: (values, { resetForm }) => {
      const newTask = values.task.trim();
      if (newTask === "") {
        alert("Please enter a valid task");
        return;
      }
      setTaskList([...tasklist, { task: newTask }]);
      localStorage.setItem("todolist", JSON.stringify([...tasklist, { task: newTask }]));

      resetForm();
    },
  });

  const handleDelete = (index) => {
    const updated = tasklist.filter((item, i) => i !== index);
    setTaskList(updated);
  };

  const handleEdit = (index) => {
    setCurrentTaskIndex(index);
    setUpdatedValue(tasklist[index].task);
    setShowModal(true);
  };

  const handleUpdate = () => {
    const updatedTasks = [...tasklist];
    if(updatedValue.trim()==="") {
      alert("Please Enter task first ");
          return ;
    }
  
    updatedTasks[currentTaskIndex].task = updatedValue.trim();
    setTaskList(updatedTasks);
    setShowModal(false);
  };

  return (
    <>
      <h1 className="header">Todo List</h1>
      <form onSubmit={formik.handleSubmit}>
        <textarea
          id="task"
          name="task"
          placeholder="Enter a task"
          {...formik.getFieldProps("task")}
          maxLength={60}
          className="text"
        ></textarea>
        <br />
        <button className="addtask" type="submit">
          Add Task
        </button>
      </form>

      {tasklist.length > 0 && (
        <div className="task-list">
          {tasklist.map((item, index) => (
            <div key={index} className="innerdiv">
              {item.task}
              <div className="task-buttons">
                <button id="edit" onClick={() => handleEdit(index)}>
                  Edit
                </button>
                <button id="delete" onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            value={updatedValue}
            onChange={(e) => setUpdatedValue(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default App;
