import { Button } from "@medusajs/ui";
import RJSFForm from "@pankajpatel/rjsf-tailwind";
import type { RJSFSchema } from "@rjsf/utils";
import validator from "@rjsf/validator-ajv8";
import { v7 as uuidv7 } from "uuid";
import { Controller } from "react-hook-form";
import { iterate } from "../utils/iterate";

const ctaSchema: RJSFSchema = {
  title: "CTA",
  type: "object",
  properties: {
    label: {
      title: "Label",
      type: "string",
    },
    link: {
      title: "Link",
      type: "string",
    },
    type: {
      title: "Type",
      type: "string",
      default: "cta",
      readOnly: true,
    },
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
  },
  required: ["label", "link"],
};

const ctaUiSchema = {
  type: {
    "ui:widget": "hidden",
  },
  key: {
    "ui:widget": "hidden",
  },
  label: {
    className: "z-[1] left-3 top-3 bg-white",
  },
};

const linkSchema: RJSFSchema = {
  title: "Link",
  type: "object",
  properties: {
    cta: ctaSchema,
    type: {
      title: "Type",
      type: "string",
      default: "link",
      readOnly: true,
    },
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
  },
  required: ["cta"],
};

const linkUiSchema = {
  type: {
    "ui:widget": "hidden",
  },
  key: {
    "ui:widget": "hidden",
  },
  cta: ctaUiSchema,
};

const imageSchema: RJSFSchema = {
  title: "Image",
  type: "object",
  properties: {
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
    type: {
      title: "Type",
      type: "string",
      default: "image",
      readOnly: true,
    },
    asset: {
      type: "object",
      properties: {
        url: {
          title: "URL",
          type: "string",
        },
      },
      required: ["url"],
    },
  },
  required: ["asset"],
};

const imageUiSchema = {
  key: {
    "ui:widget": "hidden",
  },
  type: {
    "ui:widget": "hidden",
  },
};

const cardSchema: RJSFSchema = {
  title: "Card",
  type: "object",
  properties: {
    type: {
      title: "Type",
      type: "string",
      default: "card",
      readOnly: true,
    },
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
    title: {
      title: "Title",
      type: "string",
    },
    cta: ctaSchema,
    image: imageSchema,
  },
  required: ["title", "cta", "image"],
};

const cardUiSchema = {
  type: {
    "ui:widget": "hidden",
  },
  key: {
    "ui:widget": "hidden",
  },
  cta: ctaUiSchema,
  image: imageUiSchema,
};

const columnSchema: RJSFSchema = {
  title: "Column",
  type: "object",
  properties: {
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
    title: {
      title: "Title",
      type: "string",
    },
    links: {
      title: "Links",
      type: "array",
      items: linkSchema,
    },
  },
  required: ["links"],
};

const columnUiSchema = {
  key: {
    "ui:widget": "hidden",
  },
  links: {
    items: linkUiSchema,
  },
};

const megaMenuSchema: RJSFSchema = {
  title: "Mega Menu",
  type: "object",
  properties: {
    type: {
      title: "Type",
      type: "string",
      default: "dropdown",
      readOnly: true,
    },
    key: {
      type: "string",
      default: "<placeholder>",
      readOnly: true,
    },
    title: {
      title: "Title",
      type: "string",
    },
    columns: {
      title: "Columns",
      type: "array",
      items: columnSchema,
    },
    cards: {
      title: "Cards",
      type: "array",
      items: cardSchema,
    },
  },
  required: ["columns", "cards"],
};

const megaMenuUiSchema = {
  type: {
    "ui:widget": "hidden",
  },
  key: {
    "ui:widget": "hidden",
  },
  columns: {
    items: columnUiSchema,
  },
  cards: {
    items: cardUiSchema,
  },
};

const mainFormSchema: RJSFSchema = {
  title: "Menu",
  type: "array",
  items: {
    oneOf: [megaMenuSchema, linkSchema],
  },
};

const uiSchema = {
  items: {
    oneOf: [megaMenuUiSchema, linkUiSchema],
  },
};

export const MenuForm = ({ control }) => {
  const formatBeforeSend = (data: any) => {
    const formatedData = iterate(data, (key: string, value: any) => {
      if (key === "key" && value === "<placeholder>") {
        return uuidv7();
      }

      return undefined;
    });

    return {
      target: { value: formatedData },
    };
  };

  return (
    <Controller
      name="menu"
      control={control}
      render={({ field, formState }) => {
        console.log(field, formState);
        return (
          <div className="flex flex-col gap-y-2 w-full">
            <Button
              type="button"
              className="hidden"
              onClick={() => field.onChange(formatBeforeSend(sampleData))}
            >
              Load sample data
            </Button>
            <link
              rel="stylesheet"
              href="https://cdn.jsdelivr.net/npm/@pankajpatel/rjsf-tailwind@0.0.4/dist/styles.css"
            />

            <RJSFForm
              schema={mainFormSchema}
              uiSchema={uiSchema}
              validator={validator}
              formData={field.value}
              onFocus={console.log}
              onChange={(data, e) => {
                console.log(data);

                field.onChange(formatBeforeSend(data.formData));
              }}
              onSubmit={(data, e) => {
                e.preventDefault();
                e.stopPropagation();
                field.onChange(formatBeforeSend(data.formData));
              }}
              onError={(errors) => console.log(errors)}
            >
              {/* Needed to not render the RJSF form's submit button */}
              <></>
            </RJSFForm>
          </div>
        );
      }}
    />
  );
};

const sampleData = [
  {
    type: "dropdown",
    key: "<placeholder>",
    columns: [
      {
        key: "<placeholder>",
        links: [
          {
            cta: {
              type: "cta",
              key: "<placeholder>",
              label: "11",
              link: "11",
            },
            type: "link",
            key: "<placeholder>",
          },
          {
            cta: {
              type: "cta",
              key: "<placeholder>",
              label: "12",
              link: "12",
            },
            type: "link",
            key: "<placeholder>",
          },
        ],
        title: "1",
      },
      {
        key: "<placeholder>",
        links: [
          {
            cta: {
              type: "cta",
              key: "<placeholder>",
              label: "21",
              link: "21",
            },
            type: "link",
            key: "<placeholder>",
          },
          {
            cta: {
              type: "cta",
              key: "<placeholder>",
              label: "22",
              link: "22",
            },
            type: "link",
            key: "<placeholder>",
          },
        ],
        title: "2",
      },
    ],
    cards: [
      {
        type: "card",
        key: "<placeholder>",
        cta: {
          type: "cta",
          key: "<placeholder>",
          label: "1",
          link: "1",
        },
        image: {
          key: "<placeholder>",
          type: "image",
          asset: {
            url: "http://localhost:8000/_next/image?url=https%3A%2F%2Findie-corner.fsn1.your-objectstorage.com%2FIMG_5396.jpg&w=828&q=75",
          },
        },
        title: "1",
      },
      {
        type: "card",
        key: "<placeholder>",
        cta: {
          type: "cta",
          key: "<placeholder>",
          label: "2",
          link: "2",
        },
        image: {
          key: "<placeholder>",
          type: "image",
          asset: {
            url: "http://localhost:8000/_next/image?url=https%3A%2F%2Findie-corner.fsn1.your-objectstorage.com%2FIMG_5396.jpg&w=828&q=75",
          },
        },
        title: "2",
      },
    ],
    title: "My Dropdown",
  },
  {
    cta: {
      label: "L1",
      link: "L1",
    },
    type: "link",
    key: "<placeholder>",
  },
  {
    cta: {
      label: "L2",
      link: "L2",
    },
    type: "link",
    key: "<placeholder>",
  },
];
