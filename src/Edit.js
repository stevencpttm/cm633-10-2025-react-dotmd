import { useState, useEffect } from "react";
import { Form, useLoaderData } from "react-router-dom";

function Edit() {
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");
  const { note } = useLoaderData();

  useEffect(() => {
    if (note.title && note.content) {
      setFormTitle(note.title);
      setFormContent(note.content);
    }
  }, [note]);

  return (
    <div>
      <Form method="post" action={`/note/${note.id}/edit`} className="flex">
        <div className="w-1/2 md:w-2/3 mr-4 text-md mb-12">
          <input
            type="text"
            className="w-full border px-3 py-2 rounded border-slate-400"
            placeholder="Note title"
            name="title"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
          />
          <hr className="my-4" />
          <textarea
            name="content"
            className="w-full h-96 border px-3 py-2 rounded border-slate-400"
            value={formContent}
            onChange={(e) => setFormContent(e.target.value)}
          ></textarea>
          <input
            type="submit"
            value="Update"
            className="px-4 py-2 bg-blue-600 rounded text-white"
          />
        </div>
        <div className="w-1/2 md:w-2/3 px-4 text-md">
          <h2 className="text-lg font-semibold py-2">Note 1</h2>
          <hr className="my-4" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            bibendum molestie diam ut ullamcorper. Nunc nulla arcu, luctus sed
            lorem vitae, tincidunt dapibus ex. Pellentesque habitant morbi
            tristique senectus et netus et malesuada fames ac turpis egestas.
          </p>
          <p>
            Etiam vitae dolor bibendum, tempor nibh id, placerat odio. Integer
            vel laoreet quam, eu dictum nulla. Vivamus ligula quam, tincidunt eu
            turpis eu, lobortis hendrerit neque. Vestibulum porta laoreet odio
            vitae molestie. Fusce varius efficitur turpis eu mattis. Nam libero
            mauris, consectetur vel nibh eget, rutrum scelerisque eros.
          </p>
        </div>
      </Form>
      <Form
        method="post"
        action={`/note/${note.id}/delete`}
        className="text-right"
      >
        <input
          type="submit"
          value="Delete"
          className="px-4 py-2 bg-red-600 rounded text-white"
        />
      </Form>
    </div>
  );
}

export default Edit;
