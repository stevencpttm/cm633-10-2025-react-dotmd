import { useLoaderData, Link } from "react-router-dom";
import Markdown from "react-markdown";

function Note() {
  const { id, data, note } = useLoaderData();

  return (
    <>
      <div className="w-1/2 md:w-1/3 pr-2">
        <ul className="rounded-md border text-md text-slate-700">
          {data.map((note) => {
            return (
              <li
                key={note.id}
                className={`cursor-pointer border-b px-4 py-2 hover:bg-slate-200 ${
                  note.id === id ? "bg-slate-200" : ""
                }`}
              >
                <Link to={`/note/${note.id}`}>
                  <strong>{note.title}</strong>
                  <p className="leading text-xs text-slate-500">
                    {note.content?.substring(0, 120)}...
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="w-1/2 md:w-2/3 px-4 text-md">
        <h2 className="text-lg font-semibold">{note.title}</h2>
        <hr className="my-4" />
        <div className="markdown">
          <Markdown>{note.content}</Markdown>
        </div>

        <div className="mt-12">
          <Link to={`/note/${note.id}/edit`} className="text-blue-500">
            [Edit]
          </Link>
        </div>
      </div>
    </>
  );
}

export default Note;
