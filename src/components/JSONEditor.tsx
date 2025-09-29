import React, { useState, useEffect } from "react";
import { Kbd, Select } from "@medusajs/ui";
import ReactJson, {
  ReactJsonViewProps,
  ThemeKeys,
} from "@microlink/react-json-view";

import * as Popover from "@radix-ui/react-popover";
import { Button } from "@medusajs/ui";
import {
  CogSixTooth,
  InformationCircle,
  InformationCircleSolid,
} from "@medusajs/icons";

interface JSONEditorProps {
  defaultSrc?: any;
  style?: React.CSSProperties;
  theme?: ThemeKeys;
  collapsed?: boolean;
  collapseStringsAfter?: number;
  displayObjectSize?: boolean;
  enableClipboard?: boolean;
  indentWidth?: number;
  displayDataTypes?: boolean;
  iconStyle?: ReactJsonViewProps["iconStyle"];
  onChange: (src: any) => void;
}

interface State {
  src: any;
  theme: ThemeKeys;
  collapsed: boolean;
  collapseStringsAfter: number;
  onEdit: boolean;
  onDelete: boolean;
  onAdd: boolean;
  displayObjectSize: boolean;
  enableClipboard: boolean;
  indentWidth: number;
  displayDataTypes: boolean;
  iconStyle: ReactJsonViewProps["iconStyle"];
  siteTheme: any;
}

const JSONEditor: React.FC<JSONEditorProps> = ({
  defaultSrc = {
    string: "this is a test string",
    integer: 42,
    array: [1, 2, 3, "test", NaN],
    float: 3.14159,
    object: {
      "first-child": true,
      "second-child": false,
      "last-child": null,
    },
    string_number: "1234",
    date: "2018-01-28T22:53:47.536Z",
  },
  style = {
    padding: "10px",
    borderRadius: "3px",
    margin: "10px 0px",
  },
  theme = "rjv-default",
  collapsed = false,
  collapseStringsAfter = 15,
  displayObjectSize = true,
  enableClipboard = true,
  indentWidth = 4,
  displayDataTypes = true,
  iconStyle = "triangle",
  onChange = () => { },
}) => {
  const [state, setState] = useState<State>({
    src: defaultSrc,
    theme,
    collapsed,
    collapseStringsAfter,
    onEdit: true,
    onDelete: true,
    onAdd: true,
    displayObjectSize,
    enableClipboard,
    indentWidth,
    displayDataTypes,
    iconStyle,
    siteTheme: null,
  });

  const handleEdit = (e: any) => {
    console.log(e);
    setState((p) => ({ ...p, src: e.updated_src }));
    onChange(e.updated_src);
  };

  const getThemeInput = (theme: ThemeKeys) => {
    return getSelectInput(
      [
        "apathy",
        "apathy:inverted",
        "ashes",
        "bespin",
        "brewer",
        "bright:inverted",
        "bright",
        "chalk",
        "codeschool",
        "colors",
        "eighties",
        "embers",
        "flat",
        "google",
        "grayscale",
        "grayscale:inverted",
        "greenscreen",
        "harmonic",
        "hopscotch",
        "isotope",
        "marrakesh",
        "mocha",
        "monokai",
        "ocean",
        "paraiso",
        "pop",
        "railscasts",
        "rjv-default",
        "shapeshifter",
        "shapeshifter:inverted",
        "solarized",
        "summerfruit",
        "summerfruit:inverted",
        "threezerotwofour",
        "tomorrow",
        "tube",
        "twilight",
      ].map((val) => ({ value: val, label: val })),
      theme,
      (val) => setState((p) => ({ ...p, theme: val }))
    );
  };

  const getIconStyleInput = (iconStyle: ReactJsonViewProps["iconStyle"]) => {
    return getSelectInput(
      ["circle", "square", "triangle"].map((val) => ({
        value: val,
        label: val,
      })),
      iconStyle,
      (val) => setState((p) => ({ ...p, iconStyle: val }))
    );
  };

  const getEditInput = (onEdit: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      onEdit,
      (val) => setState((p) => ({ ...p, onEdit: val }))
    );
  };

  const getAddInput = (onAdd: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      onAdd,
      (val) => setState((p) => ({ ...p, onAdd: val }))
    );
  };

  const getDeleteInput = (onDelete: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      onDelete,
      (val) => setState((p) => ({ ...p, onDelete: val }))
    );
  };

  const getEnableClipboardInput = (enableClipboard: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      enableClipboard,
      (val) => setState((p) => ({ ...p, enableClipboard: val }))
    );
  };

  const getObjectSizeInput = (displayObjectSize: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      displayObjectSize,
      (val) => setState((p) => ({ ...p, displayObjectSize: val }))
    );
  };

  const getDataTypesInput = (displayDataTypes: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      displayDataTypes,
      (val) => setState((p) => ({ ...p, displayDataTypes: val }))
    );
  };

  const getCollapsedStringsInput = (collapseStringsAfter: number) => {
    return getSelectInput(
      [0, 5, 10, 15, 20].map((val) => ({ value: val, label: val })),
      collapseStringsAfter,
      (val) => setState((p) => ({ ...p, collapseStringsAfter: val }))
    );
  };

  const getCollapsedInput = (collapsed: boolean) => {
    return getSelectInput(
      [true, false].map((val) => ({ value: val, label: String(val) })),
      collapsed,
      (val) => setState((p) => ({ ...p, collapsed: val }))
    );
  };

  const getIndentWidthInput = (indentWidth: number) => {
    return getSelectInput(
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => ({
        value: val,
        label: val,
      })),
      indentWidth,
      (val) => setState((p) => ({ ...p, indentWidth: val }))
    );
  };

  const getSelectInput = (options, value, onChange) => {
    return (
      <Select size="small" value={value} onValueChange={onChange}>
        <Select.Trigger>
          <Select.Value placeholder="Placeholder" />
        </Select.Trigger>
        <Select.Content>
          {options.map((item) => (
            <Select.Item key={item.value} value={item.value}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    );
  };

  const getNotes = (onEdit: boolean, onAdd: boolean) => {
    const notes = [];
    if (onEdit) {
      notes.push(
        <span>
          To edit a value, try <Kbd>ctrl/cmd + click</Kbd> enter edit mode
        </span>
      );
      notes.push(
        <span>
          When editing a value, try <Kbd>ctrl/cmd + Enter</Kbd> to submit
          changes
        </span>
      );
      notes.push(
        <span>
          When editing a value, try <Kbd>Escape</Kbd> key to cancel
        </span>
      );
    }
    if (onAdd) {
      notes.push(
        <span>
          When adding a new key, try <Kbd>Enter</Kbd> to submit
        </span>
      );
      notes.push(
        <span>
          When adding a new key, try <Kbd>Escape</Kbd> to cancel
        </span>
      );
    }

    if (notes.length === 0) {
      return null;
    }

    return (
      <div>
        <h3 className="font-bold text-large">Keyboard Shortcuts</h3>
        <ul className="italic flex flex-col gap-2">
          {notes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div>
      {state.siteTheme && (
        <style>
          {`
          body {
            color: ${state.siteTheme.color};
            background-color: ${state.siteTheme.bgColor};
          }

          .react-json-view {
            border: 1px solid ${state.siteTheme.borderColor};
          }

          .Select-control,
          .Select.is-open>.Select-control,
          .Select-option,
          .Select-option.is-selected,
          .Select-option.is-focused {
            background-color: ${state.siteTheme.bgColor};
            color: ${state.siteTheme.color};
          }
          .Select-option.is-focused {
            opacity: 0.8;
          }
          .Select.has-value.Select--single>.Select-control .Select-value .Select-value-label, .Select.has-value.is-pseudo-focused.Select--single>.Select-control .Select-value .Select-value-label {
            color: ${state.siteTheme.color};
          }
        `}
        </style>
      )}
      <div className="absolute top-2 right-2 z-50 flex flex-row gap-2">
        <Popover.Root>
          <Popover.Trigger asChild>
            <Button variant="secondary">
              <InformationCircle />
            </Button>
          </Popover.Trigger>

          <Popover.Portal>
            <Popover.Content
              className="w-[260px] rounded bg-white p-5 shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2)] will-change-[transform,opacity] focus:shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2),0_0_0_2px_#6d28d9] data-[state=open]:data-[side=bottom]:animate-slideUpAndFade data-[state=open]:data-[side=left]:animate-slideRightAndFade data-[state=open]:data-[side=right]:animate-slideLeftAndFade data-[state=open]:data-[side=top]:animate-slideDownAndFade"
              align="end"
              alignOffset={10}
            >
              <Popover.Close />

              <div className="flex flex-col gap-2">
                {getNotes(state.onEdit, state.onAdd)}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
        <Popover.Root>
          <Popover.Trigger asChild>
            <Button variant="secondary">
              <CogSixTooth />
            </Button>
          </Popover.Trigger>

          <Popover.Portal>
            <Popover.Content
              className="w-[520px] rounded bg-white p-5 shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2)] will-change-[transform,opacity] focus:shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2),0_0_0_2px_#6d28d9] data-[state=open]:data-[side=bottom]:animate-slideUpAndFade data-[state=open]:data-[side=left]:animate-slideRightAndFade data-[state=open]:data-[side=right]:animate-slideLeftAndFade data-[state=open]:data-[side=top]:animate-slideDownAndFade"
              align="end"
              alignOffset={10}
            >
              <Popover.Close />

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div>
                    <div>Theme:</div>
                    {getThemeInput(state.theme)}
                  </div>
                  <div>
                    <div>Icon Style:</div>
                    {getIconStyleInput(state.iconStyle)}
                  </div>
                  <div>
                    <div>Enable Edit:</div>
                    {getEditInput(state.onEdit)}
                  </div>
                  <div>
                    <div>Enable Add:</div>
                    {getAddInput(state.onAdd)}
                  </div>
                  <div>
                    <div>Enable Delete:</div>
                    {getDeleteInput(state.onDelete)}
                  </div>
                  <div>
                    <div>Enable Clipboard:</div>
                    {getEnableClipboardInput(state.enableClipboard)}
                  </div>
                </div>

                <div>
                  <div>
                    <div>Display Data Types:</div>
                    {getDataTypesInput(state.displayDataTypes)}
                  </div>
                  <div>
                    <div>Display Object Size:</div>
                    {getObjectSizeInput(state.displayObjectSize)}
                  </div>
                  <div>
                    <div>Indent Width:</div>
                    {getIndentWidthInput(state.indentWidth)}
                  </div>
                  <div>
                    <div>Collapsed:</div>
                    {getCollapsedInput(state.collapsed)}
                  </div>
                  <div>
                    <div>Collapse Strings After Length:</div>
                    {getCollapsedStringsInput(state.collapseStringsAfter)}
                  </div>
                </div>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>

      <ReactJson
        name={false}
        collapsed={state.collapsed}
        style={style}
        theme={state.theme}
        src={state.src}
        collapseStringsAfterLength={state.collapseStringsAfter}
        onEdit={state.onEdit ? handleEdit : false}
        onDelete={state.onDelete ? handleEdit : false}
        onAdd={state.onAdd ? handleEdit : false}
        displayObjectSize={state.displayObjectSize}
        enableClipboard={state.enableClipboard}
        indentWidth={state.indentWidth}
        displayDataTypes={state.displayDataTypes}
        iconStyle={state.iconStyle}
      />
    </div>
  );
};

export default JSONEditor;
