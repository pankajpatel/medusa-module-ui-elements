import { Input, Label, Textarea } from "@medusajs/ui";
import { Controller } from "react-hook-form";
import { Editor } from "./Editor";

import MDEditor from "@uiw/react-md-editor";

export const Markdown = ({ control }) => {
  return (
    <Controller
      name="markdown"
      control={control}
      render={({ field }) => (
        <div className="flex flex-col gap-y-2">
          <Label htmlFor="name" className="text-ui-fg-subtle">
            Content
          </Label>

          <MDEditor
            value={field.value}
            onChange={(val) =>
              field.onChange({
                target: { value: val },
              })
            }
          />
          <MDEditor.Markdown
            source={field.value}
            style={{ whiteSpace: "pre-wrap" }}
          />
        </div>
      )}
    />
  );
};
