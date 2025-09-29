import ReactQuill, { Quill } from "react-quill";

export const QuillEditor = ({ value, onChange }) => {
  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/quill@2.0.2/dist/quill.core.css"
        rel="stylesheet"
      />
      <link
        href="https://cdn.jsdelivr.net/npm/quill@2.0.2/dist/quill.snow.css"
        rel="stylesheet"
      />
      <ReactQuill theme="snow" value={value} onChange={onChange} />
    </>
  );
};
