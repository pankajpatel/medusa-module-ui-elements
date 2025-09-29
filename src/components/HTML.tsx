import { Input, Label, Textarea } from "@medusajs/ui";
import { Controller } from "react-hook-form";
import { QuillEditor } from "./QuillEditor";

export const HTML = ({ control }) => {
  return (
    <Controller
      name="html"
      control={control}
      render={({ field }) => (
        <div className="flex flex-col gap-y-2">
          <Label htmlFor="name" className="text-ui-fg-subtle">
            Content
          </Label>
          <QuillEditor
            {...field}
            onChange={(value) =>
              field.onChange({
                target: { value },
              })
            }
          />
        </div>
      )}
    />
  );
};
