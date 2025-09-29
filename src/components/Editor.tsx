// import "remirror/styles/all.css";
import { MarkdownEditor } from "@remirror/react-editors/markdown";
import {
  MarkdownExtension,
  BoldExtension,
  ItalicExtension,
  HeadingExtension,
} from "remirror/extensions";
import { prosemirrorNodeToHtml } from "remirror";

import {
  MarkdownToolbar,
  Remirror,
  useHelpers,
  useRemirror,
  WysiwygToolbar,
} from "@remirror/react";

export const Editor = ({ content, onChange: onValueChange }) => {
  const { manager, state, setState } = useRemirror({
    extensions: () => [
      new BoldExtension({}),
      new ItalicExtension({}),
      new HeadingExtension({}),
      new MarkdownExtension({}),
    ],
    content: content,
    selection: "start",
    stringHandler: "html",
  });

  return (
    <div className="remirror-theme">
      <link
        href="https://cdn.jsdelivr.net/npm/remirror@2.0.40/styles/all.min.css"
        rel="stylesheet"
      />
      {/* the className is used to define css variables necessary for the editor */}
      <Remirror
        manager={manager}
        initialContent={state}
        onChange={(params) => {
          setState(params.state);
          const htmlString = prosemirrorNodeToHtml(state.doc);
          onValueChange(htmlString);
        }}
      >
        {/* <WysiwygToolbar /> */}
        {/* <MarkdownToolbar /> */}
      </Remirror>
    </div>
  );
};
