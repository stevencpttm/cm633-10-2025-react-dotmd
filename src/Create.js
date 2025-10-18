import { useState } from "react";
import { Form } from "react-router-dom";
import Markdown from "react-markdown";

function Create() {
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");

  return (
    <Form method="post" action="/create" className="flex flex-1">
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
          value="Create"
          className="px-4 py-2 bg-blue-600 rounded text-white"
        />
      </div>
      <div className="w-1/2 md:w-2/3 px-4 text-md">
        <h2 className="text-lg font-semibold py-2">{formTitle}</h2>
        <hr className="my-4" />

        <div className="markdown">
          <Markdown>{formContent}</Markdown>
        </div>
      </div>
    </Form>
  );
}

export default Create;
