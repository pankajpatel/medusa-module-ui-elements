import { Input, Label, Textarea } from "@medusajs/ui";
import { Controller } from "react-hook-form";
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

import { ComponentConfig, DropZone, Puck, Render } from "@measured/puck";
import type { Config } from "@measured/puck";

type Components = {
  HeadingBlock: {
    children: string;
  };
  ParagraphBlock: {
    children: string;
  };
  Container: {
    uniqueId: string;
    title?: string;
  },
  Card: {
    text: string;
    spanCol: number;
    spanRow: number;
  }
};

const config: Config<Components, {}, "typography" | "interactive"> = {
  categories: {
    typography: {
      components: ["HeadingBlock", "ParagraphBlock"],
    },
    interactive: {},
  },
  components: {
    ParagraphBlock: {
      label: 'Paragraph Block',
      fields: {
        children: {
          type: "text",
        },
      },
      render: ({ children }) => {
        return <p>{children}</p>;
      },
    },
    HeadingBlock: {
      label: 'Heading Block',
      fields: {
        children: {
          type: "text",
        },
      },
      render: ({ children }) => {
        return <h1>{children}</h1>;
      },
    },
    Container: {
      label: 'Container',
      render: ({ uniqueId, title }) => {
        return (
          <div id={uniqueId}>
            {title && <h2>{title}</h2>}
            <DropZone
              zone="my-content"

              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                gridTemplateRows: "1fr 1fr 1fr 1fr",
                gap: 16,
              }}
            />
          </div>
        )
      },
    },
    Card: {
      label: 'Card',
      inline: true, // Enable inline mode, removing the Puck wrapper
      render: ({ text, spanCol, spanRow, puck }) => (
        <div
          ref={puck.dragRef} // Let Puck know this element is draggable
          style={{
            gridColumn: `span ${spanCol}`,
            gridRow: `span ${spanRow}`,
          }}
        >
          {text}
        </div>
      ),
    },
  },
  root: {
    render: ({ children }) => {
      // children renders <DropZone zone="default-zone" />
      return <div>{children}</div>;
    },
  },
};
// Describe the initial data
const initialData = {};

// Save the data to your database
const save = (data, field) => {
  const div = document.createElement('div');
  const root = createRoot(div);
  flushSync(() => {
    root.render(<Render config={config} data={data} />); //render puck editor here
  });
  field.onChange({
    target: {
      value: div.innerHTML,
    },
  })
};

export const PuckEditor = ({ control }) => {
  return (
    <Controller
      name="html"
      control={control}
      render={({ field }) => (
        <div className="flex flex-col w-full gap-y-2">
          <Label htmlFor="name" className="text-ui-fg-subtle">
            Content
          </Label>
          <style>{`@import 'https://unpkg.com/@measured/puck@latest/puck.css';`}</style>
          <Puck config={config} data={initialData} onPublish={(data) => save(data, field)} plugins={[]} />
        </div>
      )}
    />
  );
};
