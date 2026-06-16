import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { ErrorMessage } from "formik";

function TaskForm({ onSubmit, initialValues }) {
  const taskValidation = Yup.object({

    title: Yup.string()
      .required("Title is required"),

    description: Yup.string()
      .required("Description is required"),

    priority: Yup.string()
      .required("Priority is required"),

    due_date: Yup.date()
      .required("Due date is required"),

    status: Yup.string()
      .required("Status is required")

  });
  return (

    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={taskValidation}
      onSubmit={onSubmit}
    >

      <Form>

        {/* TITLE */}

        <div className="mb-3">
          <label className="form-label fw-bold">
            Title
          </label>

          <Field
            name="title"
            className="form-control"
          />
          <ErrorMessage
            name="title"
            component="div"
            className="text-danger"
          />
        </div>


        {/* DESCRIPTION */}

        <div className="mb-3">
          <label className="form-label fw-bold">
            Description
          </label>

          <Field
            name="description"
            className="form-control"
          />
          <ErrorMessage
            name="description"
            component="div"
            className="text-danger"
          />
        </div>


        {/* PRIORITY */}

        <div className="mb-3">
          <label className="form-label fw-bold">
            Priority
          </label>

          <Field
            as="select"
            name="priority"
            className="form-control"
          >
            <option value="">Select Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Field>
          <ErrorMessage
            name="priority"
            component="div"
            className="text-danger"
          />
        </div>


        {/* DUE DATE */}

        <div className="mb-3">
          <label className="form-label fw-bold">
            Due Date
          </label>

          <Field
            type="date"
            name="due_date"
            className="form-control"
          />
          <ErrorMessage
            name="due_date"
            component="div"
            className="text-danger"
          />
        </div>


        {/* STATUS */}

        <div className="mb-3">
          <label className="form-label fw-bold">
            Status
          </label>

          <Field
            as="select"
            name="status"
            className="form-control"
          >
            <option value="not_started">Not Started</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </Field>
          <ErrorMessage
            name="status"
            component="div"
            className="text-danger"
          />
        </div>


        {/* SAVE BUTTON */}


  <div className="d-flex ms-auto gap-2">

  <button type="submit" className="btn btn-primary">
    Save Task
  </button>

  <button type="button" className="btn btn-danger">
    Cancel
  </button>
</div>


      </Form>

    </Formik>

  );
}

export default TaskForm;