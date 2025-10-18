import React from "react";
import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import "./index.css";

import {
  createBrowserRouter,
  RouterProvider,
  redirect,
} from "react-router-dom";

import Root from "./Root";
import Home from "./Home";
import Create from "./Create";
import Note from "./Note";
import Edit from "./Edit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: async () => {
          const notesRequest = await fetch("http://localhost:3001/notes");
          const notes = await notesRequest.json();

          return {
            data: notes,
          };
        },
      },
      {
        path: "/note/:id",
        element: <Note />,
        loader: async ({ params }) => {
          const notesRequest = await fetch("http://localhost:3001/notes");
          const notes = await notesRequest.json();

          const singleNoteRequest = await fetch(
            `http://localhost:3001/notes/${params.id}`
          );
          const singleNote = await singleNoteRequest.json();

          return {
            id: Number(params.id),
            data: notes,
            note: singleNote,
          };
        },
      },
      {
        path: "/create",
        element: <Create />,
        action: async ({ request }) => {
          const body = await request.formData();
          const formData = Object.fromEntries(body);

          // Create a new post
          const createRequest = await fetch("http://localhost:3001/notes", {
            method: "post",
            body: JSON.stringify({
              title: formData.title,
              content: formData.content,
            }),
            headers: {
              "Content-Type": "application/json",
            },
          });
          const createResponse = await createRequest.json();

          return redirect(`/note/${createResponse.id}`);
        },
      },
      {
        path: "/note/:id/edit",
        element: <Edit />,
        loader: async ({ params }) => {
          const id = params.id;

          const noteRequest = await fetch(`http://localhost:3001/notes/${id}`);
          const note = await noteRequest.json();

          return {
            note: note,
          };
        },
        action: async ({ request, params }) => {
          const body = await request.formData();
          const formData = Object.fromEntries(body);

          await fetch(`http://localhost:3001/notes/${params.id}`, {
            method: "put",
            body: JSON.stringify({
              title: formData.title,
              content: formData.content,
            }),
            headers: {
              "Content-Type": "application/json",
            },
          });

          return redirect(`/note/${params.id}`);
        },
      },
      {
        path: "/note/:id/delete",
        action: async ({ params }) => {
          // Call API to Delete the node
          const deleteRequest = await fetch(
            `http://localhost:3001/notes/${params.id}`,
            {
              method: "delete",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          const deleteResponse = await deleteRequest.json();

          console.log(deleteResponse);

          // redirect to homepage
          return redirect("/");
        },
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
