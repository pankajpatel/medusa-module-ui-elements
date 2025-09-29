import type { UseFormReturn } from "react-hook-form";
import type {
  MediaFormType,
  MediaFormWrapper,
  UnsavedElement,
} from "../../types/shared-types";
import { nestedForm } from "../../utils/nestedForm";
import { GrapejsEditor } from "../GrapejsEditor";
import { HTML } from "../HTML";
import ImagesForm from "../ImagesForm";
import { Markdown } from "../Markdown";
import { MenuForm } from "../Menu";
import { PuckEditor } from "../PuckEditor";

export const ElementDataForm = ({
  type,
  control,
  form,
}: {
  type: string;
  control: any;
  form: UseFormReturn<UnsavedElement & Pick<MediaFormWrapper, "media">, any>;
}) => {
  switch (type) {
    case "images":
      return (
        <ImagesForm
          // @ts-ignore
          form={nestedForm<MediaFormType, "images">(form, "images")}
        />
      );
    case 'html': {
      const isPuck = new URLSearchParams(window.location.search).get('puck');
      if (isPuck)
        return <PuckEditor control={control} />
      return <GrapejsEditor control={control} />
    }
    case "markdown":
      return <Markdown control={control} />
    case "rich-text":
      return <HTML control={control} />
    case "highlight-strip":
      return <Markdown control={control} />
    case "seasonal-highlight":
      return <HTML control={control} />
    case "menu":
      return <MenuForm control={control} />
    default:
      return null;
  }
};
