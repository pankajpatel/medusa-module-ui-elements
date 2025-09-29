import type { ReactNode } from "react";
import { useForm } from "react-hook-form";

import { useMedusa } from "medusa-react";

import type {
  FormImage,
  MediaFormWrapper,
  UnsavedElement,
} from "../../types/shared-types";
import { prepareImages } from "../../utils/images";
import { BasicDetailsForm } from "./BasicDetailsForm";
import { ElementDataForm } from "./ElementDataForm";

export const ElementForm = ({
  header = null,
  footer = null,
  name = "element-form",
  data,
  type,
  saveElementAction,
  withBasicDetails = true,
  withData = true,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  name?: string;
  data?: any;
  type: string;
  saveElementAction?: (data?: any) => Promise<any>;
  withBasicDetails?: boolean;
  withData?: boolean;
}) => {
  const { client } = useMedusa();
  const form = useForm<UnsavedElement & Pick<MediaFormWrapper, "media">>({
    defaultValues: {
      type,
      ...data,
      ...(data?.data || {}),
      media: { images: data?.data?.images || [] },
    },
  });

  const {
    formState: { isDirty },
    handleSubmit,
    reset,
    control,
    getValues,
  } = form;

  const { type: selectedElementType } = getValues();

  const onReset = () => reset({});

  const onSubmit = handleSubmit(async (formData: any) => {
    const dataToSend = {
      data: formData.data,
      type: type ?? formData.type,
      name: formData.name,
      enabled: formData.enabled ?? false,
      placement: formData.placement || "",
      order: formData.order ? +formData.order : 1,
    };
    if (formData.type === "images") {
      let preppedImages: FormImage[] = [];

      try {
        preppedImages = await prepareImages(
          formData.images.images,
          client.admin.uploads,
        );
      } catch (error) {
        console.error(error);
        let errorMessage =
          "Something went wrong while trying to upload images.";
        const response = (error as any).response as Response;

        if (response.status === 500) {
          errorMessage = `${errorMessage} You might not have a file service configured. Please contact your administrator.`;
        }

        console.error("Error", errorMessage);
        return;
      }
      const urls = preppedImages.map((image) => image.url);

      dataToSend.data = JSON.stringify({ images: urls });
    }

    if (formData.type === "markdown" || formData.type === "highlight-strip") {
      dataToSend.data = JSON.stringify({ markdown: formData.markdown });
    }
    if (formData.type === "html" || formData.type === "seasonal-highlight") {
      dataToSend.data = JSON.stringify({ ...formData.html, justHTML: formData.html.html, html: formData.html.full });
    }
    if (formData.type === "menu") {
      dataToSend.data = JSON.stringify({ menu: formData.menu });
    }

    return await saveElementAction?.(dataToSend);
  });

  return (
    <form
      className="flex flex-col mb-2 gap-y-8"
      onSubmit={onSubmit}
      name={name}
      id={name}
    >
      {header}
      {withBasicDetails && <BasicDetailsForm control={control} />}
      {withData && (
        <div className="flex flex-row gap-8 w-full">
          <ElementDataForm
            type={selectedElementType}
            control={control}
            form={form}
          />
        </div>
      )}
      {footer}
    </form>
  );
};
