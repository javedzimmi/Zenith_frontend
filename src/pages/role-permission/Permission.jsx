import React, { useEffect, useMemo } from 'react'
import {

  Button,
  getEmptySelection,
  getSortableValue,
  Header,
  IconMap,
  IconClose,
  Layout,
  MainColumn,
  Table,
  useMobile,
  Waiting,
  IconDotHorizontal,
  Pill,
  Menu,
  IconEye,
  IconDownload,
  ColumnSortDirection,
  TextInput,
  Select,
  SidePanel,
  IconFile,
  IconFilter,
  IconRotateRepeat,
  Dropdown,
  Modal,
  IconRotateRepeat2,
  TextIconButton,
  ButtonIconPosition,
} from "@geotab/zenith";
import { useState } from 'react';
import axios from 'axios';
const Permission = () => {
  const [entities, setEntities] = useState([]);
  const [perPage, setPerPage] = useState(10);
  const [skip, setSkip] = useState(0);
  const [searchValue, setSearchValue] = useState("");

  const [page, setPage] = useState(0);
  const isMobile = useMobile();
  const [totalCountOrg, setTotalCountOrg] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [pageLoading, setPageLoading] = useState(false);

  const [sortValue, setSortValue] = useState(
    getSortableValue(page, {
      sortColumn: "",
      sortDirection: ColumnSortDirection.Descending,
    }),
  );
  const columns = useMemo(
    () => [
      {
        id: "s_no",
        title: "S.No",
        meta: { defaultWidth: 80 },
        sortable: false,
      },
      {
        id: "module",
        title: "Module",
        meta: { defaultWidth: 150 },
      },
      {
        id: "action",
        title: "Action",
        meta: { defaultWidth: 120 },
        sortable: false
      },
      {
        id: "name",
        title: "Permission Name",
        meta: { defaultWidth: 200 },
      },
      {
        id: "created_at",
        title: "Created At",
        meta: { defaultWidth: 200 },
      },
      {
        id: "created_by_name",
        title: "Created By",
        meta: { defaultWidth: 180 },
      },
      {
        id: "updated_at",
        title: "Updated At",
        meta: { defaultWidth: 200 },
      },
      {
        id: "updated_by_name",
        title: "Updated By",
        meta: { defaultWidth: 180 },
      },
    ],
    [isMobile]
  );
  const fetchData = async () => {
    try {

      const token = localStorage.getItem("token");
      setPageLoading(true);

      const res = await axios.post(
        `http://127.0.0.1:8000/api/permission/common/search`,
        {
          searchterm: searchValue,
          pageNumber: page,
          pagination: perPage,
          orderbyName: "",
          sortedby: "id",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = res?.data?.data || [];
      const total = res?.data?.total || 0;

      console.log("datttaaa", total, data)
      setTotalCount(total);

      const formattedData = data.map((item, i) => {
        const rowNumber = skip + i + 1;

        return {
          id: String(item?.id ?? rowNumber),
          s_no: rowNumber,
          module: item?.module ?? "",
          action: item?.action ?? "",
          name: item?.name ?? "",
          created_at: item?.created_at
            ? new Date(item.created_at).toLocaleString()
            : "",
          created_by_name: item?.created_by,
          updated_at: item?.updated_at
            ? new Date(item.updated_at).toLocaleString()
            : "-",
          updated_by_name: item?.updated_by,

          actions: (
            <Menu
              trigger={
                <Button>
                  <IconDotHorizontal />
                </Button>
              }
            >
              <Menu.Item id="view" name="View" onClick={() => console.log(item)} />
              <Menu.Item id="edit" name="Edit" onClick={() => console.log(item)} />
              <Menu.Item id="delete" name="Delete" onClick={() => console.log(item)} />
            </Menu>
          ),
        };
      });

      setEntities(formattedData);
    } catch (error) {
      console.error(error);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchData()
  }, [page, perPage, searchValue])

  const perPageOptions = useMemo(
    () => [
      {
        id: 5,
        children: "5",
      },
      {
        id: 10,
        children: "10",
      },
      {
        id: 25,
        children: "25",
      },
      {
        id: 50,
        children: "50",
      },
      {
        id: 100,
        children: "100",
      },
    ],
    [],
  );
  return (
    <>

      <>
        <Header>
          <Header.Title pageName={"Permission"} />

          <Header.Button id="1" icon={IconFile}>
            Export
          </Header.Button>

          <Header.Button id="2" icon={IconFilter}>
            Filter
          </Header.Button>

          <Header.Button
            onClick={() => {
              setPage(0);
              setSkip(0);
              fetchData();
            }}
            icon={IconRotateRepeat2}
            iconPosition={ButtonIconPosition.Start}
          >
            Reload
          </Header.Button>
        </Header>

        <Layout>
          <Table
            isLoading={pageLoading}
            columns={[
              ...columns,
              {
                id: "actions",
                title: "Actions",
                meta: { defaultWidth: 120 },
                sortable: false,
              },
            ]}
            entities={entities}
            sortable={{
              value: sortValue,
              onChange: setSortValue,
            }}
          >
            {/* 🔍 Search */}
            <div className="zen-pagination zen-pagination--type-compact">
              <TextInput
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search"
              />
            </div>

            {/* 📄 Per Page */}
            <div className="zen-pagination zen-pagination--type-compact">
              <span>Per Page:</span>
              <Select
                items={perPageOptions}
                value={perPage}
                onChange={(e) => {
                  setPerPage(e);
                  setPage(0);
                  setSkip(0);
                }}
              />
            </div>

            {/* 📊 Pagination */}
            <Table.Pagination
              activePage={page}
              onChange={(e) => {
                setPage(e);
                setSkip(e * perPage);
              }}
              perPage={perPage}
              total={totalCount}
            />

            {/* ❌ Empty State */}
            <Table.Empty description="No data found" />
          </Table>
        </Layout>
      </>
      );
    </>
  )
}

export default Permission
