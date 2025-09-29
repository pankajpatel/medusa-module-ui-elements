import {
  Button,
  Copy,
  Kbd,
  Switch,
  Table,
  Input,
  Select,
  StatusBadge,
} from "@medusajs/ui";
import { useState } from "react";
import { DetailsDrawer } from "./DetailsDrawer";
import { OPTIONS } from "../utils/options";
import { Link } from "react-router-dom";

export const ElementsTable = ({
  items,
  count,
  perPage,
  navigate,
  page,
  nextPage,
  previousPage,
  onChange,
}) => {
  const [openedData, setOpenedData] = useState<null | {
    id: string;
    name: string;
    type: string;
    enabled: boolean;
    data: object;
    placement: string;
    order: number;
  }>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const filteredItems = items?.filter((item) => {
    const nameMatch = (item.name || "")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const typeMatch =
      selectedType !== "all" ? item.type === selectedType : true;
    return nameMatch && typeMatch;
  });

  return (
    <>
      {openedData && (
        <DetailsDrawer
          onChange={(key, value) => onChange({ ...openedData, [key]: value })}
          element={openedData}
          onClose={() => setOpenedData(null)}
        />
      )}

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <Input
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            prefix="🔍"
          />
        </div>
        <div className="w-48">
          <Select value={selectedType} onValueChange={setSelectedType}>
            <Select.Trigger>
              <Select.Value placeholder="Filter by type" />
            </Select.Trigger>
            <Select.Content>
              <Select.Item value="all">All types</Select.Item>
              {OPTIONS.map((type) => (
                <Select.Item key={type.value} value={type.value}>
                  {type.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </div>
      </div>

      <div className="flex flex-row gap-4 flex-wrap">
        {(filteredItems || []).map((item) => {
          const date = new Date(item.created_at);

          return (
            <Link
              key={item.id}
              to={`./${item.id}`}
              className="min-w-[270px] flex flex-col p-4 rounded-lg gap-3 shadow-elevation-card-rest bg-ui-bg-subtle hover:bg-ui-bg-subtle-hover hover:shadow-elevation-card-hover hover:cursor-pointer"
              style={{ minWidth: "270px" }}
            >
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-row gap-2 items-center">
                  <Copy content={item.id} title="Copy this UI Element's ID" />
                  <Kbd>{item.type}</Kbd>
                </div>

                {/* <div onClick={(e) => e.stopPropagation()}>
                  <Switch
                    checked={item.enabled}
                    title="Click to activate or deactivate this UI Element"
                    onCheckedChange={(checked) =>
                      onChange({ ...item, enabled: checked })
                    }
                  />
                </div> */}
                <StatusBadge color={item.enabled ? "green" : "grey"}>
                  {item.enabled ? "Active" : "Inactive"}
                </StatusBadge>
              </div>
              <div className="w-[100px] overflow-hidden whitespace-nowrap text-ellipsis">
                {item.name}
              </div>

              <div className="flex flex-row justify-between items-center">
                <Kbd title="Placement of the UI Element on the page ">
                  {item.placement || "-"}
                </Kbd>
                <Kbd title="Order/Priority; the higher the number, the higher the priority">
                  {item.order || "-"}
                </Kbd>
              </div>
            </Link>
          );
        })}
      </div>
      <Table.Pagination
        count={count}
        pageSize={perPage}
        pageIndex={page - 1}
        pageCount={Math.ceil(count / perPage)}
        canPreviousPage={page > 1}
        canNextPage={page < Math.ceil(count / perPage)}
        previousPage={previousPage}
        nextPage={nextPage}
      />
    </>
  );
};
