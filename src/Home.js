import { useLoaderData } from "react-router-dom";

function Home() {
  const { data } = useLoaderData();

  return (
    <>
      <div className="w-1/2 md:w-1/3 pr-2">
        <ul className="rounded-md border text-md text-slate-700">
          {data.map((note) => {
            return (
              <li
                key={note.id}
                className="cursor-pointer border-b px-4 py-2 hover:bg-slate-200"
              >
                <strong>{note.title}</strong>
                <p className="leading text-xs text-slate-500">
                  {note.content?.substring(0, 120)}...
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="w-1/2 md:w-2/3 px-4 text-md">
        <h2 className="text-lg font-semibold">Please select a note</h2>
        <hr className="my-4" />
        <p>Select a node from the sidebar to preview the content.</p>
      </div>
    </>
  );
}

export default Home;
