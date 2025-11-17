import type { ReactNode } from "react";
import { useCallback, useMemo, useRef } from "react";
import cn from "classnames";

import "./Table.scss";

type Column = {
  label: string;
  value: string;
  children?: Column[];
};

type SortOption = {
  label: string;
  value: string;
};

type TableProps<T extends Record<string, unknown>> = {
  wrapperClassName?: string;
  containerClassName?: string;
  className?: string;
  dataList: T[];
  infoList?: string[];
  columns: Column[];
  onRowClick?: (row: T) => void;
  onCellClick?: (row: T) => void;
  sortList?: SortOption[];
  hasIndicator?: boolean;
  onSort?: (option: SortOption) => void;
  isFormatName?: boolean;
  testId?: string;
};

const formatString = (value?: string | number): string => {
  const text = `${value ?? ""}`;
  if (!text) return "-";
  return text.length > 15 ? `${text.substring(0, 12)}...` : text;
};

function Table<T extends Record<string, unknown>>({
  wrapperClassName,
  containerClassName,
  className,
  dataList,
  infoList,
  columns,
  onRowClick,
  onCellClick,
  hasIndicator,
  isFormatName,
  testId,
}: TableProps<T>): JSX.Element {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const isMultiLevel = useMemo(() => columns?.some((column) => column.children), [columns]);
  const rowSpan = useMemo(() => (isMultiLevel ? 2 : 1), [isMultiLevel]);

  const scroll = useCallback((isUp: boolean) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ top: isUp ? -20 : 20, behavior: "smooth" });
  }, []);

  return (
    <div className={cn("met-table__wrapper", wrapperClassName)}>
      <div ref={scrollRef} className={cn("met-table__container", containerClassName)}>
        <table data-testid={testId ?? "table"} className={cn("met-table", className)}>
          <thead className="met-table__header">
            <tr className="met-table__header-row">
              {columns?.map((column) => {
                if (!column.label) return null;
                return (
                  <th
                    rowSpan={rowSpan}
                    colSpan={column.children?.length}
                    key={column.label}
                    className="met-table__header-cell"
                  >
                    {column.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="met-table__body">
            {dataList?.map((data, idx) => (
              <tr key={`row_${idx}`} className="met-table__body-row">
                {columns?.map((column) => {
                  if (column.children) {
                    return column.children.map((child) => (
                      <td
                        key={`${column.label}-${child.label}`}
                        className={cn(
                          columns.length > 2 ? "met-table__body-cell" : "met-table__body-twocell"
                        )}
                      >
                        <span
                          className="met-table__body-link"
                          onClick={() => onCellClick?.(data)}
                          role="button"
                          tabIndex={0}
                        >
                          {isFormatName
                            ? formatString(data[column.value] as string)
                            : (data[column.value] as ReactNode)}
                        </span>
                        <br />
                        <span className="met-table__body-subcell">
                          {data[child.value] as ReactNode}
                        </span>
                      </td>
                    ));
                  }

                  return (
                    <td
                      key={column.value}
                      className={cn(
                        columns.length > 2 ? "met-table__body-cell" : "met-table__body-twocell"
                      )}
                    >
                      {data[column.value] as ReactNode}
                    </td>
                  );
                })}
                {onRowClick && (
                  <td
                    key="hasMore"
                    data-testid="table-row-action"
                    className="met-table__body-cell met-table__body-icon"
                    onClick={() => onRowClick(data)}
                  />
                )}
              </tr>
            ))}
            {infoList?.map((info, idx) => (
              <tr key={`inforow_${idx}`} className="met-table__body-inforow">
                <td colSpan={columns.length} className="met-table__body-infocell">
                  {info}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hasIndicator && (
        <div className="met-table__indicator">
          <div className="met-table__indicator-icon" onClick={() => scroll(true)} />
          <div className="met-table__indicator-icon" onClick={() => scroll(false)} />
        </div>
      )}
    </div>
  );
}

export type { TableProps, Column };
export default Table;
