import grapesjs, { type Editor } from "grapesjs";
import GjsEditor from "@grapesjs/react";
import { Input, Label, Textarea } from "@medusajs/ui";
import { Controller } from "react-hook-form";
import grapejsBasicBlocks from "grapesjs-blocks-basic";

export const GrapejsEditor = ({ control }) => {
  const onEditor = (editor: Editor) => {
    console.log("Editor loaded", { editor });
  };

  return (
    <Controller
      name="html"
      control={control}
      render={({ field }) => {
        return (
          <div className="flex flex-col w-full gap-y-2">
            <Label htmlFor="name" className="text-ui-fg-subtle">
              Content
            </Label>
            <GjsEditor
              style={{
                position: 'relative',
                zIndex: 0,
              }}
              // Pass the core GrapesJS library to the wrapper (required).
              // You can also pass the CDN url (eg. "https://unpkg.com/grapesjs")
              grapesjs={grapesjs}
              // Load the GrapesJS CSS file asynchronously from URL.
              // This is an optional prop, you can always import the CSS directly in your JS if you wish.
              grapesjsCss="https://unpkg.com/grapesjs/dist/css/grapes.min.css"
              // GrapesJS init options
              options={{
                height: "80vh",
                storageManager: false,
                telemetry: false,
                jsInHtml: true,
                optsHtml: {
                  tag: 'div',
                  cleanId: true,
                  keepInlineStyle: true
                },
                projectData: field.value?.jsonStructure
              }}

              plugins={[
                {
                  id: "gjs-preset-webpage",
                  src: "https://unpkg.com/grapesjs-preset-webpage",
                  options: {},
                },
                {
                  id: "gjs-blocks-basic",
                  src: "https://unpkg.com/grapesjs-blocks-basic",
                },
                {
                  id: "grapesjs-blocks-flexbox",
                  src: "https://unpkg.com/grapesjs-blocks-flexbox",
                },
                {
                  id: "grapesjs-plugin-forms",
                  src: "https://unpkg.com/grapesjs-plugin-forms",
                },
              ]}
              onEditor={onEditor}
              onUpdate={(jsonData, editor) => {
                const html = editor.getHtml();
                const js = editor.getJs();
                const css = editor.getCss();
                console.log(editor.html)
                field.onChange({
                  target: {
                    value: {
                      html,
                      js,
                      css,
                      full: `${html}<style>${css}</style>`,
                      jsonStructure: jsonData,
                    },
                  },
                })
              }}
            />
          </div>
        )
      }}
    />
  );
};
