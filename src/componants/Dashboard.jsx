import React, { useEffect, useState } from 'react';

import { toast } from 'react-toastify';
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { IoArchiveSharp } from "react-icons/io5";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { TfiReload } from "react-icons/tfi";
import { FaRegUser } from "react-icons/fa6";
import { RiArchiveDrawerFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { LuTrash2 } from "react-icons/lu";
import { MdAirplanemodeActive } from "react-icons/md";
import { MdAirplanemodeInactive } from "react-icons/md";
import { Briefcase } from "lucide-react";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { FiMinus } from "react-icons/fi";

import {
  FaUser,
  FaBriefcase,
  FaGraduationCap,
  FaFileAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdWork, MdEmail, MdPhone } from "react-icons/md";
import { IoMdArrowBack } from "react-icons/io";


import api from "../api/api.jsx"
import toastMessages from "../keys/toastMessages"
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdRestoreFromTrash } from "react-icons/md";
import { TbArrowBigRightLines } from "react-icons/tb";

import { TbArrowBadgeDownFilled } from "react-icons/tb";
import { timeAgo } from "../utils/timeAgo.js"
import { t } from '../helper/textHelper.js';

import { buttonkey } from '../keys/buttonKeys.jsx';
const Dashboard = () => {



  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);


  // ----------------------------------------------------------------------------------------------------
  const [permission, setPermission] = useState([]);
  const [users, setUsers] = useState([]);
  const [rolepemission, setRolepemission] = useState([])
  const [archiveUser, setArchiveUser] = useState([])

  const [roleCurrentPage, setRoleCurrentPage] = useState(1);
  const [permissionCurrentPage, setPermissionCurrentPage] = useState(1);
  const [userCurrentPage, setUserCurrentPage] = useState(1);
  const [archiveCurrentPage, setArchiveCurrentPage] = useState(1);
  const rowsPerPage = 10

  const totalPages = Math.ceil(permission.length / rowsPerPage)
  const startIndex = (permissionCurrentPage - 1) * rowsPerPage;
  const endIndex = (startIndex + rowsPerPage)
  const paginatedPermissions = permission.slice(startIndex, endIndex);

  // USERS PAGINATION
  const usersTotalPages = Math.ceil(users.length / rowsPerPage);
  const usersStartIndex = (userCurrentPage - 1) * rowsPerPage;
  const usersEndIndex = usersStartIndex + rowsPerPage;
  const paginatedUsers = users.slice(usersStartIndex, usersEndIndex);

  // archive
  const archiveTotalPages = Math.ceil(archiveUser.length / rowsPerPage);
  const archiveStartIndex = (archiveCurrentPage - 1) * rowsPerPage;
  const archiveEndIndex = archiveStartIndex + rowsPerPage;
  const paginatedArchive = archiveUser.slice(archiveStartIndex, archiveEndIndex);

  const roleTotalPages = Math.ceil(rolepemission.length / rowsPerPage);
  const roleStartIndex = (roleCurrentPage - 1) * rowsPerPage;
  const roleEndIndex = roleStartIndex + rowsPerPage;
  const paginatedRole = rolepemission.slice(roleStartIndex, roleEndIndex);


  const groupedPermissions = permission.reduce((acc, p) => {
    acc[p.module] = acc[p.module] || [];
    acc[p.module].push(p)
    return acc
  }, {})


  const togglePermission = (id) => {

    setSelectedPermission(prev =>
      prev.includes(id)
        ? prev.filter(p => p !== id)
        : [...prev, id]

    );
  };

  const toggleModule = (modulePermissions) => {
    const ids = modulePermissions.map(p => p.id);
    const allChecked = ids.every(id =>
      selectedPermission.includes(id)

    );
    if (allChecked) {
      setSelectedPermission(prev =>
        prev.filter(id => !ids.includes(id))

      );

    } else {
      setSelectedPermission(prev =>
        Array.from(new Set([...prev, ...ids]))

      );
    }
  };


  const isModuleChecked = (modulePermissions) =>
    modulePermissions.some(p =>
      selectedPermission.includes(p.id)

    )



  // ---------------------------------------------------------------------
  const [refresh, setRefresh] = useState(false)

  const [roleName, setRoleName] = useState("")

  const [selectedPermission, setSelectedPermission] = useState([])

  const [moduleName, setModuleName] = useState("")
  const [actionName, setActionName] = useState("");


  const [editPermissionId, setEditPermissionId] = useState(null);
  const [editDesignationId, setEditDesignationId] = useState(null);

  const [editRoleid, setEditRoleid] = useState(null);
  const [editUserId, setEditUserId] = useState(null);
  const [userName, setUserName] = useState(null)
  const [userEmail, setUserEmail] = useState(null)

  const [step, setStep] = useState(1)
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);






  const [selectedUserId, setSelectedUserId] = useState(null);
  const [employeeDetails, setEmployeeDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const [formData, setFormData] = useState({
    // account
    name: "",
    email: "",
    password: "",
    confirm_password: "",

    designation_id: "",

    // personal
    gender: "",
    dob: "",
    mobile_number: "",
    personal_email: "",
    emergency_contact: "",
    blood_group: "",
    marital_status: "",
    current_address: "",
    city: "",
    state: "",
    pin_code: "",

    // official
    joining_date: "",
    employment_type: "",
    work_location: "",
    shift: "",

    // professional
    total_experience_year: "",
    primary_skill: "",
    skill_level: "",
    current_responsibility: "",
    probation_period_months: "",
    confirmationa_date: "",

    // education
    highest_qualification: "",
    course_type: "",
    education_status: "",

    // document
    document_type: "",
    document_file: "",
    document_number: ""
  });



  const createUserHandler = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      designation_id: Number(formData.designation_id),
      total_experience_year: formData.total_experience_year
        ? Number(formData.total_experience_year)
        : null,
      probation_period_months: formData.probation_period_months || null,
    };

    console.log("FINAL PAYLOAD 👉", payload);

    try {
      const response = await api.post(
        "http://127.0.0.1:8000/api/employee/employee_create",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message || "Employee created successfully");
    } catch (error) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Validation failed"
      );
    }
  };




  // const [selectedRole, setSelectedRole] = useState([]);

  const [selectedRole, setSelectedRole] = useState(null);


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [permissionModel, setpermissionModel] = useState(false)
  const [updatePermissionModel, setupdatePermissionModel] = useState(false)
  const [designationModel, setDesignationModel] = useState(false)
  const [updateDesignationModel, setUpdateDesignationModel] = useState(false)

  const [viewRole, setViewRole] = useState(null); // 👁 only for view


  const [roles, setRoles] = useState([])

  const [designation, setDesignation] = useState([]);

  const [activeDesignation, setActiveDesignation] = useState([])

  const [trashUser, setTrashUser] = useState([])


  const [designationName, setDesignationName] = useState("");

  const [state, setState] = useState("dashboard");

  // Get role from localStorage
  const role = JSON.parse(localStorage.getItem("roles") || "[]");


  const permissions = JSON.parse(localStorage.getItem("permissions") || "[]")
  // Assign permission
  const token = localStorage.getItem("token");

  const submitPermissionHandeler = async (e) => {
    e.preventDefault();

    const payload = {
      module: moduleName,
      action: actionName
    }

    try {
      const response = await api.post(
        "http://127.0.0.1:8000/api/permission/create-permission",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(toastMessages.permissionCreate);
      setModuleName("");
      setActionName("");
      setRefresh(prev => !prev);
      setState("permission");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Failed to create permission"
      );

      console.error("ERROR:", error);
    }
  };

  const updatePermission = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/permission/update_permission/${editPermissionId}`,
        {
          module: moduleName,
          action: actionName
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      toast.success(toastMessages.permissionUpdate);

      setModuleName("");
      setActionName("");
      setEditPermissionId(null);

      setRefresh(prev => !prev);
      setState("permission");

    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Failed to update permission"
      );
    }

  }

  const deletePermission = async (permId) => {
    try {
      const response = await api.delete(
        `http://127.0.0.1:8000/api/permission/delete-permission/${permId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // ✅ SUCCESS TOAST (FIXED)
      toast.success(toastMessages.permissionDelete);

      // ✅ refresh list
      setRefresh(prev => !prev);

    } catch (error) {


      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Cannot delete permission. It is assigned to roles."
      );

      console.error("DELETE ERROR:", error);
    }
  };



  const deleteUserRoleHandler = async (userId) => {

    try {
      const response = await api.delete(`http://127.0.0.1:8000/api/user_role/delete-user-role/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      toast.success(toastMessages.userDelete);

      // ✅ refresh list
      setRefresh(prev => !prev);


    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Cannot delete role. It is assigned to user."
      );

      console.error("DELETE ERROR:", error);


    }


  }



  // ✅ CREATE ROLE + PERMISSIONS
  const CreateRolePermission = async (e) => {
    e.preventDefault();

    const payload = {
      name: roleName,
      permissions: selectedPermission,

    };

    try {
      const response = await api.post(
        "http://127.0.0.1:8000/api/role-permission/create",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRoleName("")
      setSelectedPermission([])

      toast.success(toastMessages.roleCreate);

      setRefresh(prev => !prev);
      setState("role");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Something went wrong"
      );

      console.error("ERROR:", error);
    }
  };


  const updateRolePermission = async (e) => {
    e.preventDefault()
    const payload = {
      name: roleName,
      permissions: selectedPermission
    }
    try {

      const response = await api.put(`http://127.0.0.1:8000/api/role-permission/role_update/${editRoleid}`,
        payload,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      )

      toast.success(response.data.message || "Role updated successfully");

      setEditRoleid(null);
      setRoleName("");
      setSelectedPermission([]);
      setRefresh(prev => !prev);
      setState("role");
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Failed to update role"
      );

    }

  }

  const delete_role_per = async (roleId) => {

    try {
      const response = await api.delete(`http://127.0.0.1:8000/api/role-permission/role_per_dele/${roleId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      toast.success(toastMessages.roleDelete);

      // ✅ refresh list
      setRefresh(prev => !prev);

    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Cannot delete role. It is assigned to user."
      );

      console.error("DELETE ERROR:", error);

    }

  }

  const handleRoleToggle = (id) => {
    setSelectedRole(id);
  }

  const updateUserRole = async (e) => {
    e.preventDefault();

    if (!selectedRole) {
      toast.error("Please select a role");
      return;
    }

    try {
      await api.put(
        `http://127.0.0.1:8000/api/user_role/update_user/${editUserId}`,
        { role_id: selectedRole },   // ✅ EXACT MATCH
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(toastMessages.userUpdate);
      setEditUserId(null);
      setSelectedRole(null);
      setRefresh(prev => !prev);
      setState("users");

    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to update user role");
    }
  };

  const handleArchive = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/${id}/archive`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      )
      toast.success("user archive success")

      setUsers(prevUsers => {
        const archivedUser = prevUsers.find(u => u.id === id);


        if (archivedUser) {
          setArchiveUser(prev => [archivedUser, ...prev]);
        }

        return prevUsers.filter(u => u.id !== id);
      });

    } catch (error) {
      toast.error(response.error)

    }

  }

  const handleRestore = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/${id}/restore`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      toast.success("User restored successfully");


      setArchiveUser(prevArchive => {
        const restoredUser = prevArchive.find(u => u.id === id);


        if (restoredUser) {
          setUsers(prev => [restoredUser, ...prev]);
        }

        return prevArchive.filter(u => u.id !== id);
      });


    } catch (error) {
      toast.error(response.error)

    }
  }




  const submitDesignationHandeler = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "http://127.0.0.1:8000/api/designation/create",
        {
          name: designationName,   // ✅ correct payload
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Designation created successfully");

      setDesignationName("");      // ✅ clear input
      setState("designation");     // ✅ go back to list

      // optional: refresh list
      // fetchDesignation();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Something went wrong"
      );
    }
  };

  const deleteDesignation = async (id) => {
    if (!window.confirm("Are you sure you want to delete this designation?")) {
      return;
    }

    try {
      const res = await api.delete(
        `http://127.0.0.1:8000/api/designation/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data?.message || "Designation deleted successfully");

      // refresh list
      setRefresh((prev) => !prev);

    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Failed to delete designation"
      );
    }
  };


  const updateDesignation = async (e) => {
    e.preventDefault()

    try {
      const res = await api.put(
        `http://127.0.0.1:8000/api/designation/update/${editDesignationId}`,
        {
          name: designationName,   // ✅ correct payload
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data?.message || "Designation update successfully");

      // refresh list
      setDesignationName("");          // clear input
      setEditDesignationId(null);      // reset edit id
      setState("designation");         // back to list
      setRefresh((prev) => !prev);

    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Failed to update designation"
      );
    }
  };

  const active_designation = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/designation/active/designation/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      )
      toast.success("designation active success")


    } catch (error) {
      toast.error(response.error)

    }

  }
  const inactive_designation = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/designation/inactive/designation/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      )
      toast.success("designation inactive success")


    } catch (error) {
      toast.error(response.error)

    }

  }

  const togalDesignation = (id, status) => {
    if (status) {
      inactive_designation(id)
    } else {
      active_designation(id)
    }

    setDesignation(prev =>
      prev.map(item => item.id === id
        ? { ...item, status: !item.status }
        : item

      )
    )

    setActiveDesignation(prev => {
      if (status) {
        return prev.filter(item => item.id !== id);

      } else {
        const activatedItem = designation.find(item => item.id === id);
        return [...prev, { ...activatedItem, status: true }];
      }
    })

  }


  const handleTrash = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/tarsh_user/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      )
      toast.success("user trash success")



    } catch (error) {
      toast.error(response.error)

    }

  }

  const handleTrashRestore = async (id) => {
    try {
      const response = await api.put(`http://127.0.0.1:8000/api/restore_trash_user/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      toast.success("Trash user restored successfully");


    } catch (error) {
      toast.error(
      error.response?.data?.detail || 
      error.message || 
      "Restore failed"
    );

    }
  }





  // Fetch data
  useEffect(() => {
    const fetchRolePermissions = async () => {
      const response = await api.get("http://127.0.0.1:8000/api/role-permission/role_permission",

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setRolepemission(response.data.data)
      console.log("ROLE PERMISSIONS:", response.data.data);

    }
    // fetch users-----------------------------------------------------------------
    const fetchUsers = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/user_role/role-user",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data.data);
      console.log("users guys", res.data.data)
    };
    const fetcharchiveuser = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/user_role/archive_user",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setArchiveUser(res.data.data)
      console.log("archive user", res.data.data)
    }
    // fetch permissions-------------------------------------------------------------
    const fetchpermission = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/permission/permission",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPermission(res.data.data);

      console.log("permission hai bhai", res.data.data)

    };
    const fetchrole = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/user_role/role",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRoles(res.data.data);
      console.log("roles", res.data.data)

    };

    const fetchDesignation = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/designation/get",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      setDesignation(res.data.data)
      console.log("designation", res.data.data)
    }
    const fetchActiveDesignation = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/designation/active",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      setActiveDesignation(res.data.data)
      console.log("active designation", res.data.data)
    }

    const fetchtrashuser = async () => {
      const res = await api.get("http://127.0.0.1:8000/api/trash_user",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setTrashUser(res.data.data)
      console.log("trash user", res.data.data)
    }


    fetchtrashuser()
    fetchrole()
    fetchUsers();
    fetchpermission();
    fetchRolePermissions();
    fetcharchiveuser();
    fetchDesignation();
    fetchActiveDesignation();

  }, [refresh]);


  const fetchEmployeeDetails = async (userId) => {
    setLoadingDetails(true);
    try {
      const res = await api.get(`http://127.0.0.1:8000/api/employee/emp_details/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      );
      setEmployeeDetails(res.data.data);
      console.log("emp details", res.data.data)
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };


  useEffect(() => {
    if (state === "detail_emp" && selectedUserId) {
      fetchEmployeeDetails(selectedUserId);
    }
  }, [state, selectedUserId]);

  useEffect(() => {
    if (state === "detail_emp") {
      setEmployeeDetails(null); // 👈 defensive reset
    }
  }, [selectedUserId]);

  // ---------------- UI ------------------
  const inputClass =
    "w-full border rounded px-2 py-2 text-xs border-gray-400 focus:outline-none  ";

  return (
    <div>

      {/* ------------ ADMIN CHECK ------------- */}
      <div className=" flex h-[calc(100vh-4rem)] overflow-hidden">

        {/* ================= LEFT SIDEBAR ================= */}
        <div
          className={`
    shadow-2xl border-r shadow border-gray-400  text-gray-600
    bg-gray-50
    sticky top-0 z-40
    transition-all duration-300 ease-in-out
    ${sidebarOpen ? "w-60" : "w-10"}
    h-full
 
  `}
        >
          <div className="p-3">

            {/* SIDEBAR TOGGLE BUTTON */}
            <div className="flex justify-end mb-2">
              <button
                onClick={() => {
                  setSidebarOpen(!sidebarOpen);
                  setOpenMenu(null); // sidebar band ho → sab dropdown band
                }}
                className={` transition-transform duration-400 ${sidebarOpen ? "rotate-90" : "rotate-0"
                  }`}
              >
                <TbArrowBigRightLines size={18} />
              </button>
            </div>



            {/* ========== USER DROPDOWN ========== */}
            <div>
              <div
                onClick={() =>
                  setOpenMenu(openMenu === "user" ? null : "user")
                }
                className={`p-2 rounded cursor-pointer flex items-center 
          ${sidebarOpen ? "justify-between " : "justify-center"}
          ${openMenu === "user" ? "text-blue-500" :
                    " hover:text-blue-500"}
          `}
              >
                <span className="font-semibold flex items-center  gap-2 text-sm">
                  <FaRegUser />
                  {sidebarOpen && t("USER")}
                </span>

                {sidebarOpen && (
                  <span className="transition-transform duration-300">
                    {openMenu === "user" ? (
                      <FiMinus size={16} />
                    ) : (
                      <HiOutlinePlusSmall size={18} />
                    )}
                  </span>
                )}
              </div>

              <div
                className={`overflow-hidden transition-all ml-6 border-l border-slate-700 pl-4 mt-1 space-y-1 duration-400 ml-2
          ${openMenu === "user" && sidebarOpen ? "max-h-96 mt-2 " : "max-h-0"}`}
              >
                <div className="space-y-2">

                  {permissions.includes("ROLE_VIEWS") && (
                    <div
                      className={`p-2  cursor-pointer flex items-center gap-2
                ${state === "role"
                          ? " text-blue-600 font-medium text-xs"
                          : "text-xs font-medium"}`}
                      onClick={() => setState("role")}
                    >
                      {sidebarOpen && t("ROLE")}
                    </div>
                  )}

                  {permissions.includes("PERMISSION_VIEWS") && (
                    <div
                      className={`p-2  cursor-pointer flex items-center gap-2
                ${state === "permission"
                          ? "text-blue-600 font-medium text-xs"
                          : "text-xs font-medium"}`}
                      onClick={() => setState("permission")}
                    >
                      {sidebarOpen && t("PERMISSION")}
                    </div>
                  )}

                  {permissions.includes("USER_VIEW") && (
                    <div
                      className={`p-2 rounded cursor-pointer flex items-center gap-2
                ${state === "users"
                          ? "text-blue-600 font-medium text-xs"
                          : "text-xs font-medium"}`}
                      onClick={() => setState("users")}
                    >
                      {sidebarOpen && t("USERS")}
                    </div>
                  )}

                </div>
              </div>
            </div>

            {/* ========== SETTINGS DROPDOWN ========== */}
            <div className="mt-2">
              <div
                onClick={() =>
                  setOpenMenu(openMenu === "settings" ? null : "settings")
                }
                className={`p-2 rounded cursor-pointer flex items-center hover:bg-gray-200
          ${sidebarOpen ? "justify-between" : "justify-center"}
          ${openMenu === "settings" ? "text-blue-500" : "hover:text-blue-500"}
          `}
              >
                <span className="font-semibold flex text-sm items-center gap-2">
                  ⚙ {sidebarOpen && t("Settings")}
                </span>

                {sidebarOpen && (
                  <span
                    className={`transition-transform  text-sm duration-400 $
                      }`}
                  >
                    {openMenu === "settings" ? (<FiMinus size={16} />) : (<HiOutlinePlusSmall size={18} />)}
                  </span>
                )}
              </div>

              <div
                className={`overflow-hidden transition-all ml-6 border-l border-slate-700 pl-4 mt-1 space-y-1 duration-400 ml-2
          ${openMenu === "settings" && sidebarOpen ? "max-h-60 mt-2" : "max-h-0"}`}
              >


                <div className="space-y-2">

                  {/* ===== MASTER (HOVER TARGET) ===== */}
                  <div className="relative group">
                    <div
                      className={`
        p-2 cursor-pointer flex items-center justify-between
        text-xs font-medium
        hover:text-blue-600
      `}
                    >
                      <div className="flex items-center gap-2">
                        👤 {sidebarOpen && t("Master")}
                      </div>

                      {sidebarOpen && (
                        <MdKeyboardArrowRight
                          size={18}
                          className="transition-transform duration-300 group-hover:rotate-90"
                        />
                      )}
                    </div>

                    {/* ===== HOVER SUBMENU (OPEN ONLY ON MASTER HOVER) ===== */}
                    {sidebarOpen && (
                      <div
                        className={`
                          border
                        ml-6 mt-1 space-y-1
                                overflow-hidden
                                       max-h-0
                                 opacity-0
                          group-hover:max-h-40
                            group-hover:opacity-100
                               transition-all duration-300
                                      `}
                      >
                        {/* DESIGNATION */}
                        <div
                          onClick={() => setState("designation")}
                          className={`
            p-2 rounded cursor-pointer text-sm flex items-center gap-2
            ${state === "designation"
                              ? "text-blue-700 font-medium text-xs"
                              : "hover:text-blue-700 text-xs font-medium"
                            }
          `}
                        >
                          <Briefcase size={16} />
                          {t("Designation")}
                        </div>


                      </div>
                    )}
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <main className="flex-1 overflow-y-auto transition-all duration-300 ease-in-out">

          {/* DASHBOARD */}
          {state === "dashboard" && (
            <h2 className="text-3xl text-gray-200 p-3 font-bold">Welcome to Dashboard</h2>
          )}

          {/* ROLE TABLE */}
          {state === "role" && (
            <div className="bg-gray-50 shadow-md p-3 min-h-[520px] flex flex-col">



              <div className="flex items-center justify-between border-b border-gray-300 pb-2">

                <h3 className="text-m text-black ">Roles & Permissions</h3>
                <div>
                  {permissions.includes("ROLE_CREATE") && (
                    <button className="font-normal text-xs bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200" onClick={() => setState("create_role")}>
                      {buttonkey.CREATE}
                    </button>
                  )}

                </div>


              </div>

              <div className='flex justify-end gap-3 items-center mb- mb-1 mt-1'>
                <div className="flex justify-center items-center hover:bg-gray-200  border rounded border-gray-300 px-2  gap-3">
                  <TfiReload size={10} className="stroke-[1]" />
                  <button className=" text-xs p-1">
                    Reload
                  </button>
                </div>
                {
                  rolepemission.length > rowsPerPage && (
                    <div className='flex justify-center items-center mb-1 mt-2 gap-0.5'>
                      <button disabled={roleCurrentPage === 1} onClick={() => setRoleCurrentPage((p) => p - 1)} className='text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 '>
                        <MdKeyboardArrowLeft />

                      </button>
                      {
                        Array.from({ length: roleTotalPages }, (_, i) => i + 1).map(
                          (page) => (
                            <button key={page}
                              onClick={() => setRoleCurrentPage(page)}
                              className={`px-1 border rounded ${roleCurrentPage === page ?
                                ""

                                : "px-1 text-sm "
                                }`}
                            >
                              {page}
                            </button>
                          )
                        )

                      }
                      <button
                        disabled={roleCurrentPage === roleTotalPages}
                        onClick={() => setRoleCurrentPage((p) => p + 1)}
                        className='text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 '

                      >

                        <MdKeyboardArrowRight />
                      </button>

                    </div>
                  )
                }

              </div>

              {role.length === 0 ? (
                <p className="text-gray-500">No roles found</p>
              ) : (
                <div className="w-full border border-gray-300 rounded">
                  <table className="w-full">

                    {/* ================= HEADER ================= */}
                    <thead>
                      <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-50">

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("HASH")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        {["ROLE_DELETE", "ROLE_UPDATE"].some(p => permissions.includes(p)) && (
                          <th className="relative px-4 py-3 text-center font-medium">
                            {t("ACTION")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                        )}

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("NAME")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("VIEW")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("CREATED_AT")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("CREATED_BY")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("UPDATED_AT")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="px-4 py-3 text-left font-medium">
                          {t("UPDATED_BY")}
                        </th>

                      </tr>
                    </thead>

                    {/* ================= BODY ================= */}
                    <tbody>
                      {paginatedRole.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-200 hover:bg-gray-100 transition"
                        >
                          <td className="px-4 py-1 text-xs">{index + 1}</td>

                          {["ROLE_DELETE", "ROLE_UPDATE"].some(p => permissions.includes(p)) && (
                            <td className="px-4 py-1 text-center">
                              <div className="relative inline-block group">

                                {/* ACTION BUTTON */}
                                <button className="p-1.5 rounded border border-gray-300 hover:bg-gray-100">
                                  <BsThreeDotsVertical size={16} />
                                </button>

                                {/* DROPDOWN (last row bhi hide nahi hoga) */}
                                <div
                                  className="
  absolute right-0 bottom-full mb-1
  w-20 bg-white border border-gray-300 rounded shadow-lg
  opacity-0 invisible
  group-hover:opacity-100 group-hover:visible
  group-hover:-translate-y-1
  transition-all duration-150
  z-[999]
"

                                >
                                  {permissions.includes("ROLE_UPDATE") && (
                                    <button
                                      onClick={() => {
                                        setEditRoleid(item.role_id);
                                        setRoleName(item.role_name);
                                        setSelectedPermission(
                                          item.permissions.map(p => p.permission_id)
                                        );
                                        setState("update-role");
                                      }}
                                      className="flex w-full items-center gap-2 px-3 py-2 text-xs hover:bg-gray-100"
                                    >
                                      <CiEdit size={14} />
                                      Edit
                                    </button>
                                  )}

                                  {permissions.includes("ROLE_DELETE") && (
                                    <button
                                      onClick={() => delete_role_per(item.role_id)}
                                      className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                                    >
                                      <MdDelete size={14} />
                                      Delete
                                    </button>
                                  )}
                                </div>

                              </div>
                            </td>
                          )}

                          <td className="px-4 py-1 text-xs">
                            <span className='rounded-lg px-1 bg-sky-200'>
                              {item.role_name}
                            </span>
                          </td>

                          <td className="px-4 py-1 text-xs">
                            <button
                              onClick={() => {
                                setViewRole(item);
                                setIsModalOpen(true);
                              }}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <FaEye />
                            </button>
                          </td>

                          <td className="px-4 py-1 text-xs">
                            {item.created_at
                              ? new Date(item.created_at).toLocaleString(undefined, {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })
                              : "-"}
                          </td>

                          <td className="px-4 py-1 text-xs">{item.created_by_name}</td>

                          <td className="px-4 py-1 text-xs">
                            {item.updated_at
                              ? new Date(item.updated_at).toLocaleString(undefined, {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })
                              : "-"}
                          </td>

                          <td className="px-4 py-1 text-xs">{item.updated_by_name}</td>
                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>




              )}
            </div>
          )}

          {state === "create_role" && (
            <div className="bg-gray-50 p-6  shadow max-w-6xl">
              <h2 className="text-m text-black ">Create Role</h2>

              <form onSubmit={CreateRolePermission} className="space-y-4">

                <input
                  type="text"
                  placeholder="Role name"

                  onChange={(e) => setRoleName(e.target.value)}
                  className="border p-2 w-full border-solid border-black focus:outline-none rounded-2xl"
                  required
                />
                <h3 className="text-sm text-black ">Assign Permissions:</h3>

                <div className="max-h-[50vh] overflow-y-auto pr-2">
                  {Object.entries(groupedPermissions).map(([module, perms]) => (
                    <div key={module} className="border rounded p-2 mb-1 hover:bg-gray-50">

                      {/* MASTER CHECKBOX */}
                      <label className="flex items-center text-xs gap-1 font-bold mb-1 hover:text-blue-600">
                        <input
                          className='max-w-sm'
                          type="checkbox"
                          checked={isModuleChecked(perms)}
                          onChange={() => toggleModule(perms)}
                        />
                        {module}
                      </label>

                      {/* CRUD CHECKBOXES */}
                      <div className="grid grid-cols-4 gap-1 pl-4 ">
                        {perms.map((p) => (
                          <label key={p.id} className="flex gap-1 text-xs items-center hover:text-blue-600">
                            <input
                              type="checkbox"
                              checked={selectedPermission.includes(p.id)}
                              onChange={() => togglePermission(p.id)}
                            />
                            {p.action}
                          </label>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  className="font-normal text-xs bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200"
                >
                  {buttonkey.CREATE}

                </button>

              </form>
            </div>
          )}
          {state === "update-role" && (
            <div className="bg-gray-50 p-6 shadow max-w-6xl">
              <h2 className="text-m text-black">Update Role</h2>

              <form onSubmit={updateRolePermission} className="space-y-4">

                {/* Role Name */}
                <input
                  type="text"
                  placeholder="Role name"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  className="border p-2 w-full border-solid border-black focus:outline-none rounded-2xl"
                  required
                />

                <h3 className="text-sm text-black">Update Permissions:</h3>

                {/* Permissions */}
                <div className="max-h-[50vh] overflow-y-auto pr-2">
                  {Object.entries(groupedPermissions).map(([module, perms]) => (
                    <div
                      key={module}
                      className="border rounded p-2 mb-1 hover:bg-gray-50"
                    >

                      {/* MASTER CHECKBOX */}
                      <label className="flex items-center gap-2 text-xs font-semibold mb-1 cursor-pointer hover:text-blue-600">
                        <input
                          type="checkbox"
                          className="h-3 w-3 accent-blue-600"
                          checked={isModuleChecked(perms)}
                          onChange={() => toggleModule(perms)}
                        />
                        <span>{module}</span>
                      </label>

                      {/* CRUD CHECKBOXES */}
                      <div className="grid grid-cols-4 gap-1 pl-4">
                        {perms.map((p) => (
                          <label
                            key={p.id}
                            className="flex items-center gap-2 text-xs cursor-pointer hover:text-blue-600"
                          >
                            <input
                              type="checkbox"
                              className="h-3 w-3 accent-blue-600"
                              checked={selectedPermission.includes(p.id)}
                              onChange={() => togglePermission(p.id)}
                            />
                            <span>{p.action}</span>
                          </label>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="font-normal text-xs bg-gray-50 text-black px-2 py-1 border border-solid border-gray-400 rounded hover:bg-gray-200"
                >
                  {buttonkey.UPDATE}
                </button>

              </form>
            </div>
          )}


          {isModalOpen && viewRole && (
            <div className="fixed inset-0 mt-10 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

              {/* Modal Box */}
              <div className="bg-white w-full max-w-xl rounded-lg shadow-lg p-6 relative">

                {/* Header */}
                <div className="flex justify-between items-center border-b pb-3">
                  <h3 className="text-lg font-semibold">
                    Permissions for :

                    <span className='font-semibold text-blue-800'>
                      {viewRole.role_name}
                    </span>
                  </h3>

                </div>

                {/* Body */}
                <div className="mt-4 max-h-80 overflow-y-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-100 border-b">
                        <th className="p-2 text-left">#</th>
                        <th className="p-2 text-left">Assigned Permissions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {viewRole.permissions && viewRole.permissions.length > 0 ? (
                        viewRole.permissions.map((p, index) => (
                          <tr key={p.permission_id} className="border-b">
                            <td className="p-2 text-xs">{index + 1}</td>
                            <td className="p-2">
                              <span className="px-3 py-1 text-xs">
                                {p.permission_name}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="2" className="p-3 text-center text-gray-500">
                            No permissions assigned
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Footer */}
                <div className="flex justify-end mt-4 border-t pt-3">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="bg-white font-semibold text-red-700 border border-solid border-red-800 px-2 py-1 rounded hover:bg-red-800 hover:text-white"
                  >
                    Close
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* PERMISSION LIST */}
          {state === "permission" && (
            <div className="bg-gray-50 shadow-md p-3 min-h-[520px] flex flex-col">
              <div className="flex items-center justify-between border-b border-gray-300 pb-2">
                <h3 className="text-m text-black">Permissions</h3>

                <div>

                  {permissions.includes("PERMISSION_CREATE") && (
                    <button className="font-normal text-xs bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200" onClick={() => setpermissionModel(true)}>
                      {buttonkey.CREATE}
                    </button>
                  )}

                </div>



              </div >

              <div className='flex justify-end gap-3 items-center mb-1 mt-1 '>
                <div className="flex justify-center items-center border hover:bg-gray-200 rounded border-gray-300 px-2  gap-3">
                  <TfiReload size={10} className="stroke-[1]" />
                  <button className="text-xs p-1 ">
                    Reload
                  </button>
                </div>
                {
                  permission.length > rowsPerPage && (
                    <div className='flex justify-center items-center mb-1 mt-2 gap-0.5'>
                      <button disabled={permissionCurrentPage === 1} onClick={() => setPermissionCurrentPage((p) => p - 1)} className=' text-black   hover:bg-gray-100 font-semibold disabled:opacity-50 '>
                        <MdKeyboardArrowLeft />



                      </button>
                      {
                        Array.from({ length: totalPages }, (_, i) => i + 1).map(
                          (page) => (
                            <button key={page}
                              onClick={() => setPermissionCurrentPage(page)}
                              className={`px-1 border rounded ${permissionCurrentPage === page ?
                                ""

                                : "px-1 text-sm "
                                }`}
                            >
                              {page}
                            </button>
                          )
                        )

                      }
                      <button
                        disabled={permissionCurrentPage === totalPages}
                        onClick={() => setPermissionCurrentPage((p) => p + 1)}
                        className=' text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 '

                      >

                        <MdKeyboardArrowRight />


                      </button>

                    </div>
                  )
                }

              </div>


              {permission.length === 0 ? (
                <p>No permission found</p>
              ) : (
                <div className="w-full border border-gray-300 rounded">
                  <table className="w-full">

                    {/* ================= HEADER ================= */}
                    <thead>
                      <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-50">

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("HASH")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        {["PERMISSION_UPDATE", "PERMISSION_DELETE"].some(p => permissions.includes(p)) && (
                          <th className="relative px-4 py-3 text-center font-medium">
                            {t("ACTION")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                        )}

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("PERMISSION_NAME")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("CREATED_AT")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("CREATED_BY")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="relative px-4 py-3 text-left font-medium">
                          {t("UPDATED_AT")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>

                        <th className="px-4 py-3 text-left font-medium">
                          {t("UPDATED_BY")}
                        </th>

                      </tr>
                    </thead>

                    {/* ================= BODY ================= */}
                    <tbody>
                      {paginatedPermissions.map((item, index) => (
                        <tr
                          key={item.id}
                          className="border-b border-gray-200 hover:bg-gray-100 transition"
                        >
                          <td className="px-4 py-1 text-xs">{index + 1}</td>

                          {["PERMISSION_UPDATE", "PERMISSION_DELETE"].some(p => permissions.includes(p)) && (
                            <td className="px-4 py-1 text-center">
                              <div className="relative inline-block group">

                                {/* ACTION BUTTON */}
                                <button className="p-1.5 rounded border border-gray-300 hover:bg-gray-100">
                                  <BsThreeDotsVertical size={16} />
                                </button>

                                {/* DROPDOWN */}
                                <div
                                  className="
                    absolute right-0 bottom-full mb-1
  w-20 bg-white border border-gray-300 rounded shadow-lg
  opacity-0 invisible
  group-hover:opacity-100 group-hover:visible
  group-hover:-translate-y-1
  transition-all duration-150
  z-[999]
                  "
                                >
                                  {permissions.includes("PERMISSION_UPDATE") && (
                                    <button
                                      onClick={() => {
                                        setEditPermissionId(item.id);
                                        setModuleName(item.module);
                                        setActionName(item.action);
                                        setupdatePermissionModel(true);

                                      }}
                                      className="flex w-full items-center gap-2 px-3 py-2 text-xs hover:bg-gray-100"
                                    >
                                      <CiEdit size={14} />
                                      Edit
                                    </button>
                                  )}

                                  {permissions.includes("PERMISSION_DELETE") && (
                                    <button
                                      onClick={() => deletePermission(item.id)}
                                      className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                                    >
                                      <MdDelete size={14} />
                                      Delete
                                    </button>
                                  )}
                                </div>

                              </div>
                            </td>
                          )}

                          <td className="px-4 py-1 text-xs">
                            <span className=' rounded-lg px-1 bg-green-100'>
                              {item.name}
                            </span>

                          </td>

                          <td className="px-4 py-1 text-xs">
                            {item.created_at
                              ? new Date(item.created_at).toLocaleString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                              : "-"}
                          </td>

                          <td className="px-4 py-1 text-xs">
                            <span className=' rounded-lg px-2 bg-yellow-100'>
                              {item.created_by_name}

                            </span>

                          </td>

                          <td className="px-4 py-1 text-xs">
                            {item.updated_at
                              ? new Date(item.updated_at).toLocaleString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                              : "-"}
                          </td>

                          <td className="px-4 py-1 text-xs">
                            <span className='rounded-lg px-2 bg-yellow-100'>
                              {item.updated_by_name}
                            </span></td>
                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>

              )}
            </div>
          )}
          {permissionModel && (
            <div className="fixed inset-0 mt-10 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="bg-white p-6 rounded shadow max-w-xl w-full">
                <h2 className="text-m text-black mb-4">Create Permission</h2>

                <form
                  onSubmit={submitPermissionHandeler}
                  className="space-y-4"
                >
                  {/* ✅ Inputs in one line & centered */}
                  <div className="flex justify-center gap-4">
                    <input
                      className="border p-2 w-1/2 border-solid border-black focus:outline-none text-xs rounded-2xl"
                      type="text"
                      placeholder="Module name"
                      value={moduleName}
                      onChange={(e) => setModuleName(e.target.value)}
                      required
                    />

                    <input
                      className="border p-2 w-1/2 border-solid border-black focus:outline-none text-xs rounded-2xl"
                      type="text"
                      placeholder="Action name"
                      value={actionName}
                      onChange={(e) => setActionName(e.target.value)}
                      required
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="font-normal text-xs bg-gray-50 text-black px-2 py-1 border border-solid border-gray-400 rounded hover:bg-gray-200"
                    >
                      {buttonkey.SUBMIT}
                    </button>

                    <button
                      type="button"
                      onClick={() => setpermissionModel(false)}
                      className="bg-white text-xs font-semibold text-red-700 border border-solid border-red-800 px-2 py-1 rounded hover:bg-red-800 hover:text-white"
                    >
                      {buttonkey.CANCLE}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {updatePermissionModel && (
            <div className='fixed inset-0 mt-10 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm '>
              <div className="bg-white p-6 rounded shadow max-w-lg w-full">
                <h2 className="text-m text-black mb-4">Update Permission</h2>

                <form onSubmit={updatePermission} className="space-y-4">
                  <input
                    className="border w-full text-xs rounded p-2"
                    type="text"
                    placeholder="Enter module name"
                    value={moduleName}
                    onChange={(e) => setModuleName(e.target.value)}
                    required
                  />
                  <input
                    className="border w-full text-xs rounded p-2"
                    type="text"
                    placeholder="Enter action name"
                    value={actionName}
                    onChange={(e) => setActionName(e.target.value)}
                    required
                  />

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="font-normal text-xs bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200"
                    >
                      {buttonkey.UPDATE}
                    </button>

                    <button
                      type="button"
                      onClick={() => setupdatePermissionModel(false)}
                      className="font-normal text-xs bg-gray-50  text-red-500 px-2 py-1 border border-solid rounded border-red-500 rounded- hover:bg-gray-200"
                    >
                      {buttonkey.CANCLE}
                    </button>
                  </div>

                </form>
              </div>
            </div>

          )}

          {/* USERS TABLE */}
          {state === "users" && (
            <div className="bg-gray-50 shadow-md p-3 min-h-[520px] flex flex-col">
              <div className='flex items-center justify-between border-b border-gray-300 pb-2'>

                <h3 className="text-m text-black">Users</h3>
                <div className='flex items-center  gap-2 '>
                  <button className="flex items-center justify-center gap-1 font-normal text-xs bg-white bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200" onClick={() => setState("trash_user")}>
                    <LuTrash2 /> Trash
                  </button>

                  {permissions.includes("USER_ARCHIVE") && (
                    <button className=" flex items-center justify-center gap-1 font-normal text-xs bg-white bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200" onClick={() => setState("archive_user")}>
                      <RiArchiveDrawerFill /> Archived
                    </button>
                  )}
                  {permissions.includes("USER_CREATE") && (
                    <button className="font-normal text-xs bg-white text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-200" onClick={() => setState("create_emp")}>
                      {buttonkey.CREATE}
                    </button>
                  )}
                </div>

              </div>
              <div className='flex justify-end gap-3 items-center mb-1 mt-1'>

                <div className="flex justify-center hover:bg-gray-200  items-center border rounded border-gray-300 px-2  gap-3">
                  <TfiReload size={10} className="stroke-[1]" />
                  <button className="text-xs p-1">
                    Reload
                  </button>
                </div>

                {
                  users.length > rowsPerPage && (
                    <div className='flex justify-center items-center  gap-0.5'>



                      <button disabled={userCurrentPage === 1} onClick={() => setUserCurrentPage((p) => p - 1)} className=' text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 '>
                        <MdKeyboardArrowLeft />

                      </button>
                      {
                        Array.from({ length: usersTotalPages }, (_, i) => i + 1).map(
                          (page) => (
                            <button key={page}
                              onClick={() => setUserCurrentPage(page)}
                              className={`px-1 border rounded ${userCurrentPage === page ?
                                ""

                                : " px-1 text-sm "
                                }`}
                            >
                              {page}
                            </button>
                          )
                        )

                      }
                      <button
                        disabled={userCurrentPage === usersTotalPages}
                        onClick={() => setUserCurrentPage((p) => p + 1)}
                        className=' text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50'

                      >

                        <MdKeyboardArrowRight />

                      </button>

                    </div>
                  )
                }

              </div>


              <div className="w-full border border-gray-300 rounded">
                <table className="w-full">

                  {/* ================= HEADER ================= */}
                  <thead>
                    <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-50">

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("HASH")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      {["USER_UPDATE", "USER_DELETE", "USER_ARCHIVE"].some(p => permissions.includes(p)) && (
                        <th className="relative px-4 py-3 text-center font-medium">
                          {t("ACTION")}
                          <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                        </th>
                      )}

                      <th className="relative px-4 py-3 text-left font-medium">
                        View
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium ">
                        {t("NAME")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("EMAIL")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("ROLE")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("CREATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("CREATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("UPDATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("UPDATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>

                      <th className="relative px-4 py-3 text-left font-medium">
                        {t("STATUS")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>



                    </tr>
                  </thead>

                  {/* ================= BODY ================= */}
                  <tbody>
                    {paginatedUsers.map((u, index) => (
                      <tr
                        key={u.id}
                        className="border-b border-gray-200 hover:bg-gray-100 bg-gray-50 transition"
                      >
                        <td className="px-4 py-1 text-xs">{index + 1}</td>

                        {["USER_UPDATE", "USER_DELETE", "USER_ARCHIVE"].some(p => permissions.includes(p)) && (
                          <td className="px-4 py-1 text-xs">
                            <div className="relative inline-block group">

                              {/* ACTION BUTTON */}
                              <button className="p-1.5 rounded border border-gray-300 hover:bg-gray-100">
                                <BsThreeDotsVertical size={16} />
                              </button>

                              {/* DROPDOWN */}
                              <div
                                className="
                    absolute right-0 bottom-full 
  w-20 bg-white border border-gray-300 rounded shadow-lg
  opacity-0 invisible
  group-hover:opacity-100 group-hover:visible
  group-hover:-translate-y-1
  transition-all duration-150
  z-[999]
                  "
                              >
                                {permissions.includes("USER_UPDATE") && (
                                  <button
                                    onClick={() => {
                                      setEditUserId(u.id);
                                      setUserName(u.name);
                                      setUserEmail(u.email);
                                      setSelectedRole(u.role?.id || null);
                                      setState("update-user");
                                    }}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs hover:bg-gray-100"
                                  >
                                    <CiEdit size={14} />
                                    Edit
                                  </button>
                                )}

                                {permissions.includes("USER_DELETE") && (
                                  <button
                                    onClick={() => handleTrash(u.id)}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                                  >
                                    <MdDelete size={14} />
                                    Delete
                                  </button>
                                )}

                                {permissions.includes("USER_ARCHIVE") && (
                                  <button
                                    onClick={() => handleArchive(u.id)}
                                    className="flex w-full items-center gap-2 px-3 py-2 text-xs text-yellow-600 hover:bg-yellow-50"
                                  >
                                    <IoArchiveSharp size={16} />
                                    Archive
                                  </button>
                                )}
                              </div>

                            </div>
                          </td>
                        )}

                        <td className="px-4 py-1 text-xs">
                          <button
                            onClick={() => {
                              setEmployeeDetails(null);
                              setSelectedUserId(u.id);
                              setState("detail_emp");
                            }}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <FaEye />
                          </button>
                        </td>

                        <td className="px-4 py-1 text-xs ">
                          <span className='rounded-lg bg-violet-200 px-2'>{u.name}  </span></td>
                        <td className="px-4 py-1 text-xs">{u.email}</td>

                        <td className="px-4 py-1 text-xs">
                          {u.roles.length > 0 ? (
                            <span className="font-semibold">{u.roles[0].name}</span>
                          ) : (
                            <span className="text-gray-400">No Role</span>
                          )}
                        </td>

                        <td className="px-4 py-1 text-xs">
                          {u.created_at
                            ? new Date(u.created_at).toLocaleString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : "-"}
                        </td>

                        <td className="px-4 py-1 text-xs">{u.created_by_name}</td>

                        <td className="px-4 py-1 text-xs">
                          {u.updated_at
                            ? new Date(u.updated_at).toLocaleString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : "-"}
                        </td>

                        <td className="px-4 py-1 text-xs">{u.updated_by_name}</td>

                        <td className="px-4 py-1 text-xs">
                          {u.is_active ? (
                            <span className="text-green-600">🟢 Active</span>
                          ) : (
                            <span className="text-gray-500">
                              🔴 Inactive {timeAgo(u.last_logout_at)}
                            </span>
                          )}
                        </td>



                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

            </div>
          )}
          {state === "update-user" && (
            <div className='flex justify-center items-center  py-2 bg-gray-50'>
              <div className=" bg-white p-4  rounded-lg shadow-md max-w-lg w-full">

                {/* Header */}
                <h2 className="text-lg font-bold text-blue-800">
                  Update User Role
                </h2>

                <form onSubmit={updateUserRole} className="space-y-2">

                  {/* User Info Card */}
                  <div className="flex items-center gap-4 bg-gray-50 border border-blue-800 rounded-lg p-2">
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 
                        flex items-center justify-center font-bold text-lg uppercase">
                      {userName?.charAt(0)}
                    </div>

                    <div>
                      <p className="text-gray-800 font-semibold">{userName}</p>
                      <p className="text-sm text-gray-500">{userEmail}</p>
                    </div>
                  </div>

                  {/* Role Section */}
                  <div>
                    <h3 className="font-semibold pb-1 text-gray-700">
                      Assign Roles
                    </h3>

                    <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                      {roles.map(item => (
                        <label
                          key={item.id}
                          className="flex items-center gap-3 p-1 rounded 
                         hover:bg-gray-100 cursor-pointer "
                        >
                          <input
                            type="radio"
                            value={item.id}
                            checked={selectedRole === (item.id)}
                            onChange={() => handleRoleToggle(item.id)}
                            className="accent-blue-600 "
                          />
                          <span className="text-gray-700 hover:text-blue-600">{item.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-1 flex justify-between">
                    <button
                      type="submit"
                      className="bg-white font-semibold text-blue-800 border border-solid border-blue-800 px-2 py-1 rounded hover:bg-blue-800 hover:text-white"
                    >
                      {buttonkey.UPDATE}
                    </button>
                    <button
                      type="submit"
                      onClick={() => setState("users")}
                      className="bg-white font-semibold text-red-700 border border-solid border-red-800 px-2 py-1 rounded hover:bg-red-800 hover:text-white"
                    >
                      {buttonkey.CANCLE}
                    </button>
                  </div>

                </form>
              </div>
            </div>

          )}

          {state === "archive_user" && (
            <div className="bg-gray-100 shadow-md p-3 min-h-[520px] flex flex-col">

              <button className='flex' onClick={() => setState("users")}><FaArrowAltCircleLeft size={18} /></button>
              <h3 className="text-m text-black">Archived Users</h3>

              <div className='flex justify-end gap-3 items-center '>

                <div className="flex justify-center items-center border rounded border-gray-300 px-2  gap-3">
                  <TfiReload size={10} className="stroke-[1]" />
                  <button className="text-xs p-1">
                    Reload
                  </button>
                </div>

                {archiveTotalPages > 1 && (
                  <div className="flex justify-center items-center mb-2 gap-1">
                    <button
                      disabled={archiveCurrentPage === 1}
                      onClick={() => setArchiveCurrentPage(p => p - 1)}
                      className="text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 "
                    >
                      <MdKeyboardArrowLeft />
                    </button>

                    {Array.from({ length: archiveTotalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setArchiveCurrentPage(page)}
                        className={`px-2 border rounded ${archiveCurrentPage === page
                          ? ""
                          : "px-1 text-sm "
                          }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      disabled={archiveCurrentPage === archiveTotalPages}
                      onClick={() => setArchiveCurrentPage(p => p + 1)}
                      className="text-blac   hover:bg-gray-100 font-semibold disabled:opacity-50 "
                    >
                      <MdKeyboardArrowRight />
                    </button>
                  </div>
                )}


              </div>

              <div className="w-full border border-gray-300 rounded">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-100">
                      <th className="relative px-4 py-3 text-left font-medium">{t("HASH")}</th>
                      {["USER_UPDATE", "USER_DELETE"].every((p) => permissions.includes(p)) && (
                        <th>{t("ACTION")}</th>
                      )}
                      <th className="relative px-4 py-3 text-left font-medium">{t("NAME")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("EMAIL")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("ROLE")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>


                      <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" /></th>



                      <th className="relative px-4 py-3 text-left font-medium">{t("STATUS")}</th>


                      <th className="relative px-4 py-3 text-left font-medium">Archived_at
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedArchive.map((u, index) => (
                      <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50 bg-gray-100 transition">
                        <td className="p-1 text-xs text-left">{index + 1}</td>
                        {["USER_UPDATE", "USER_DELETE", "USER_ARCHIVE"].some(p => permissions.includes(p)) && (
                          <td className="px-4 py-1 text-xs">
                            <div className="flex justify-center">
                              <div className="relative group">

                                {/* MAIN GROUP BUTTON */}
                                <button className="p-1 rounded hover:bg-gray-200">
                                  <BsThreeDotsVertical size={18} />
                                </button>

                                {/* DROPDOWN */}
                                <div
                                  className="absolute mt-1 left-7 top-2 w-26 bg-white border border-solid border-black rounded shadow-lg
                     opacity-0 invisible group-hover:opacity-100 group-hover:visible
                     transition-all duration-150 z-50"
                                >


                                  {/* DELETE USER */}
                                  {permissions.includes("USER_DELETE") && (
                                    <button
                                      onClick={() => deleteUserRoleHandler(u.id)}
                                      className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-red-50 text-red-600"
                                    >
                                      <MdDelete size={16} />
                                      Delete
                                    </button>
                                  )}
                                  {permissions.includes("USER_ARCHIVE") && (
                                    <button
                                      onClick={() => handleRestore(u.id)}
                                      className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-yellow-50 text-yellow-600"
                                    >
                                      <MdRestoreFromTrash size={16} />
                                      Unarchive
                                    </button>
                                  )}
                                </div>

                              </div>
                            </div>
                          </td>
                        )}

                        <td className="px-4 py-1 text-xs">{u.name}</td>

                        <td className="px-4 py-1 text-xs">{u.email}</td>
                        <td className="px-4 py-1 text-xs">
                          {u.roles.length > 0 ? (
                            <span className=" py-1  text-xs font-bold rounded-full">
                              {u.roles[0].name}
                            </span>
                          ) : (
                            <span className="text-gray-400 text-sm ">No Role</span>
                          )}
                        </td>


                        <td className="px-4 py-1 text-xs">{u.created_at ? new Date(u.created_at).toLocaleString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }) : "-"}</td>

                        <td className='px-4 py-1 text-xs'>{u.created_by}</td>

                        <td className="px-4 py-1 text-xs">{u.
                          updated_at ? new Date(u.
                            updated_at).toLocaleString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }) : "-"}</td>

                        <td className='px-4 py-1 text-xs'>{u.
                          updated_by
                        }</td>

                        <td className='px-4 py-1 text-xs'>{u.is_active ? (
                          <span className="text-green-600 text-xs">🟢 Active now</span>
                        ) : (
                          <span className="text-gray-500 text-xs">
                            🔴 Inactive {timeAgo(u.last_logout_at)}
                          </span>
                        )}</td>



                        <td className="px-4 py-1 text-xs">{u.archived_at
                          ? new Date(u.archived_at
                          ).toLocaleString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }) : "-"}</td>



                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>


            </div>
          )}


          {
            state === "designation" && (
              <div className="bg-gray-50 shadow-md p-3 min-h-[520px] flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-m text-black">Designation</h3>

                  <div>
                    <button className="font-normal text-xs bg-gray-50  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-300" onClick={() => setDesignationModel(true)}>
                      {buttonkey.CREATE}
                    </button>

                  </div>




                </div>
                {designation.length === 0 ? (
                  <p>No designation found</p>
                ) : (

                  <div className='w-full border border-gray-300 rounded'>
                    <table className="w-full">
                      <thead>
                        <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-50">
                          <th className="relative px-4 py-3 text-left font-medium ">{t("HASH")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>

                          <th className="relative px-4 py-3 text-left font-medium">{t("ACTION")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>

                          <th className="relative px-4 py-3 text-left font-medium">{t("DESIGNATION_NAME")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>

                          <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_AT")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                          <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_BY")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                          <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_AT")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                          <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_BY")}
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>
                          <th className="relative px-4 py-3 text-left font-medium">Status
                            <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                          </th>

                        </tr>
                      </thead>

                      <tbody>
                        {designation.map((item, index) => (

                          <tr key={item.id} className="border-b  transition hover:text-blue-600">
                            <td className="px-4 py-1 text-xs">{index + 1}</td>
                            <td className="px-4 py-1 text-xs">
                              <div className="flex justify-center">


                                <div className="relative group">
                                  {/* MAIN GROUP BUTTON */}
                                  <button className="p-1 rounded hover:bg-gray-200">
                                    <BsThreeDotsVertical size={18} />
                                  </button>

                                  {/* DROPDOWN */}
                                  <div className="absolute border-black border-solid mt-1 w-33 left-7 top-2 bg-white border rounded shadow-lg
                        opacity-0 invisible group-hover:opacity-100 group-hover:visible
                        transition-all duration-150 z-50">

                                    {/* EDIT */}

                                    <button
                                      onClick={() => {
                                        setEditDesignationId(item.id);
                                        setDesignationName(item.name);
                                        setUpdateDesignationModel(true)
                                      }}
                                      className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-gray-100 text-black"
                                    >
                                      <CiEdit size={16} />
                                      Edit
                                    </button>


                                    {/* DELETE */}

                                    <button
                                      onClick={() => deleteDesignation(item.id)}
                                      className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-red-50 text-red-600"
                                    >
                                      <MdDelete size={16} />
                                      Delete
                                    </button>

                                  </div>
                                </div>

                              </div>
                            </td>

                            <td className="px-4 py-1 text-xs">
                              <span className='rounded-lg bg-pink-200 px-2'>{item.name}</span></td>

                            <td className='px-4 py-1 text-xs'>
                              {item.created_at ? new Date(item.created_at).toLocaleString(undefined, {

                                dateStyle: "medium",
                                timeStyle: "short"
                              }) : "-"}</td>

                            <td className='px-4 py-1 text-xs'>{item.created_by_name}</td>
                            {/* <td>{item.updated_at}</td> */}
                            <td className='px-4 py-1 text-xs'>
                              {item.updated_at ? new Date(item.updated_at).toLocaleString(undefined, {

                                dateStyle: "medium",
                                timeStyle: "short",
                              })
                                : "-"}

                            </td>
                            <td className='px-4 py-1 text-xs'>{item.updated_by_name}</td>
                            <td className='px-4 py-1 text-xs'>
                              <div className="flex ">
                                <span onClick={() => togalDesignation(item.id, item.status)}
                                  className={`p-3 py-1 cursor-pointer rounded transition-all
                                    ${item.status
                                      ? "text-green-600 hover:text-green-800"
                                      : "text-red-500 hover:text-red-800"
                                    }
                                    
                                    `}

                                >
                                  {item.status ? <MdAirplanemodeActive size={16} /> : <MdAirplanemodeInactive size={16} />}
                                </span>



                              </div>
                            </td>





                          </tr>
                        ))}
                      </tbody>

                    </table>

                  </div>

                )}
              </div>


            )
          }

          {designationModel && (
            <div className="fixed inset-0 mt-10 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="bg-white p-6 rounded shadow max-w-lg w-full">

                <h2 className="text-m text-black mb-4">
                  Create Designation

                </h2>

                <form
                  onSubmit={submitDesignationHandeler}
                  className="space-y-4"
                >
                  <input
                    className="border text-xs p-2 w-full border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded"
                    type="text"

                    placeholder="Designation"
                    value={designationName}
                    onChange={(e) => setDesignationName(e.target.value)}
                    required
                  />

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="font-normal text-xs bg-gray-100  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-300"
                    >
                      {buttonkey.SUBMIT}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDesignationModel(false)}
                      className="font-normal text-xs bg-gray-100  text-red-500  px-2 py-1 border border-solid rounded border-red-500 rounded- hover:bg-gray-300"
                    >
                      {buttonkey.CANCLE}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {updateDesignationModel && (
            <div className="fixed inset-0 mt-10 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="bg-white p-6 rounded shadow max-w-lg w-full">

                <h2 className="text-m text-black mb-4">
                  Update Designation
                </h2>

                <form
                  onSubmit={updateDesignation}
                  className="space-y-4"
                >
                  <input
                    className="border p-2 w-full text-xs border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded"
                    type="text"
                    placeholder='Designation'
                    value={designationName}
                    onChange={(e) => setDesignationName(e.target.value)}
                    required
                  />

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="font-normal text-xs bg-gray-100  text-black px-2 py-1 border border-solid rounded border-gray-400 rounded- hover:bg-gray-300"
                    >
                      {buttonkey.SUBMIT}
                    </button>

                    <button
                      type="button"
                      onClick={() => setUpdateDesignationModel(false)}
                      className="font-normal text-xs bg-gray-100  text-red-500 px-2 py-1 border border-solid rounded border-red-500 rounded- hover:bg-gray-300"
                    >
                      {buttonkey.CANCLE}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {state === "create_emp" && (
            <form
              onSubmit={createUserHandler}
              className="bg-gray-50 mx-auto p-4 h-[calc(100vh-64px)] flex flex-col overflow-hidden"
            >

              {/* ===== Scrollable Content ===== */}
              <div className="flex-1  min-h-0 overflow-y-auto pr-2">

                {/* Header */}
                <div>
                  <h2 className="text-xl">Create Employee</h2>
                  <p className="text-gray-500 text-sm">
                    Fill details to create your employee
                  </p>
                </div>

                {/* Account Info */}
                {step === 1 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Account Information
                    </h3>

                    <div className="p-3">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 items-start">

                        {/* LEFT SIDE */}
                        <div className="md:col-span-2 grid grid-cols-2 gap-4">

                          {/* Full Name */}
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-gray-600">
                              Full Name
                            </label>
                            <input
                              className={inputClass}
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter full name"
                            />
                          </div>

                          {/* Email */}
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-gray-600">
                              Email Address
                            </label>
                            <input
                              className={inputClass}
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Enter email address"
                            />
                          </div>

                          {/* Password */}
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-gray-600">
                              Password
                            </label>
                            <input
                              className={inputClass}
                              type="password"
                              name="password"
                              value={formData.password}
                              onChange={handleChange}
                              placeholder="Enter password"
                            />
                          </div>

                          {/* Confirm Password */}
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-gray-600">
                              Confirm Password
                            </label>
                            <input
                              className={inputClass}
                              type="password"
                              name="confirm_password"
                              value={formData.confirm_password}
                              onChange={handleChange}
                              placeholder="Re-enter password"
                            />
                          </div>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-medium text-gray-600">
                            Designation
                          </label>
                          <select
                            className={inputClass}
                            name="designation_id"
                            value={formData.designation_id}
                            onChange={handleChange}
                          >
                            <option value="">Select designation</option>
                            {activeDesignation.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>

                      </div>
                    </div>
                  </div>
                )}

                {/* Personal Info */}
                {step === 2 && (
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Details</h3>

                    <div className="grid grid-cols-3 md:grid-cols-3 gap-8 items-start">

                      {/* Gender */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Gender</label>
                        <select
                          className={inputClass}
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                        >
                          <option value="">Select gender</option>
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>

                      {/* Date of Birth */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Date of Birth</label>
                        <input
                          className={inputClass}
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Mobile Number */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Mobile Number</label>
                        <input
                          className={inputClass}
                          name="mobile_number"
                          value={formData.mobile_number}
                          onChange={handleChange}
                          placeholder="Enter mobile number"
                        />
                      </div>

                      {/* Personal Email */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Personal Email</label>
                        <input
                          className={inputClass}
                          name="personal_email"
                          value={formData.personal_email}
                          onChange={handleChange}
                          placeholder="Enter personal email"
                        />
                      </div>

                      {/* Emergency Contact */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Emergency Contact
                        </label>
                        <input
                          className={inputClass}
                          name="emergency_contact"
                          value={formData.emergency_contact}
                          onChange={handleChange}
                          placeholder="Emergency contact number"
                        />
                      </div>

                      {/* Blood Group */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Blood Group</label>
                        <select
                          className={inputClass}
                          name="blood_group"
                          value={formData.blood_group}
                          onChange={handleChange}
                        >
                          <option value="">Select blood group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>

                      {/* Marital Status */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Marital Status
                        </label>
                        <select
                          className={inputClass}
                          name="marital_status"
                          value={formData.marital_status}
                          onChange={handleChange}
                        >
                          <option value="">Select marital status</option>
                          <option value="single">Single</option>
                          <option value="married">Married</option>
                          <option value="divorced">Divorced</option>
                          <option value="widowed">Widowed</option>
                          <option value="separated">Separated</option>
                        </select>
                      </div>

                      {/* Current Address */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Current Address
                        </label>
                        <input
                          className={inputClass}
                          name="current_address"
                          value={formData.current_address}
                          onChange={handleChange}
                          placeholder="Enter current address"
                        />
                      </div>

                      {/* City */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">City</label>
                        <input
                          className={inputClass}
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter city"
                        />
                      </div>

                      {/* State */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">State</label>
                        <input
                          className={inputClass}
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="Enter state"
                        />
                      </div>

                      {/* Pin Code */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">Pin Code</label>
                        <input
                          className={inputClass}
                          name="pin_code"
                          value={formData.pin_code}
                          onChange={handleChange}
                          placeholder="Enter pin code"
                        />
                      </div>

                    </div>
                  </section>
                )}

                {/* Professional */}
                {step === 3 && (
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Professional Experience</h3>

                    <div className="grid grid-cols-3 md:grid-cols-3 gap-4">

                      {/* Total Experience */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Total Experience (Years)
                        </label>
                        <input
                          className={inputClass}
                          type="number"
                          name="total_experience_year"
                          value={formData.total_experience_year}
                          onChange={handleChange}
                          placeholder="e.g. 3"
                        />
                      </div>

                      {/* Probation Period */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Probation Period (Months)
                        </label>
                        <input
                          className={inputClass}
                          type="number"
                          name="probation_period_months"
                          value={formData.probation_period_months}
                          onChange={handleChange}
                          placeholder="e.g. 6"
                        />
                      </div>

                      {/* Skill Level */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Skill Level
                        </label>
                        <select
                          className={inputClass}
                          name="skill_level"
                          value={formData.skill_level}
                          onChange={handleChange}
                        >
                          <option value="">Select skill level</option>
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                          <option value="expert">Expert</option>
                        </select>
                      </div>

                      {/* Primary Skill */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Primary Skill
                        </label>
                        <input
                          className={inputClass}
                          name="primary_skill"
                          value={formData.primary_skill}
                          onChange={handleChange}
                          placeholder="e.g. React, Python"
                        />
                      </div>

                      {/* Current Responsibility */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Current Responsibility
                        </label>
                        <input
                          className={inputClass}
                          name="current_responsibility"
                          value={formData.current_responsibility}
                          onChange={handleChange}
                          placeholder="Current role / responsibility"
                        />
                      </div>

                      {/* Confirmation Date */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Confirmation Date
                        </label>
                        <input
                          className={inputClass}
                          type="date"
                          name="confirmationa_date"
                          value={formData.confirmationa_date}
                          onChange={handleChange}
                        />
                      </div>

                    </div>
                  </section>
                )}

                {/* Education */}
                {step === 4 && (
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Education</h3>

                    <div className="grid grid-cols-3 md:grid-cols-3 gap-4">

                      {/* Highest Qualification */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Highest Qualification
                        </label>
                        <select
                          className={inputClass}
                          name="highest_qualification"
                          value={formData.highest_qualification}
                          onChange={handleChange}
                        >
                          <option value="">Select highest qualification</option>
                          <option value="high_school">High School (10th)</option>
                          <option value="intermediate">Intermediate (12th)</option>
                          <option value="diploma">Diploma</option>
                          <option value="graduate">Graduate</option>
                          <option value="post_graduate">Post Graduate</option>
                          <option value="doctorate">Doctorate (PhD)</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      {/* Course Type */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Course Type
                        </label>
                        <select
                          className={inputClass}
                          name="course_type"
                          value={formData.course_type}
                          onChange={handleChange}
                        >
                          <option value="">Select course type</option>
                          <option value="regular">Regular</option>
                          <option value="distance">Distance</option>
                          <option value="online">Online</option>
                          <option value="part_time">Part Time</option>
                        </select>
                      </div>

                      {/* Education Status */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Education Status
                        </label>
                        <select
                          className={inputClass}
                          name="education_status"
                          value={formData.education_status}
                          onChange={handleChange}
                        >
                          <option value="">Select education status</option>
                          <option value="completed">Completed</option>
                          <option value="pursuing">Pursuing</option>
                          <option value="discontinued">Discontinued</option>
                          <option value="on_hold">On Hold</option>
                        </select>
                      </div>

                    </div>
                  </section>
                )}

                {/* Official */}
                {step === 5 && (
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Official Info</h3>

                    <div className="grid grid-cols-3 md:grid-cols-3 gap-4">

                      {/* Joining Date */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Joining Date
                        </label>
                        <input
                          className={inputClass}
                          type="date"
                          name="joining_date"
                          value={formData.joining_date}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Employment Type */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Employment Type
                        </label>
                        <select
                          className={inputClass}
                          name="employment_type"
                          value={formData.employment_type}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select employment type</option>
                          <option value="full_time">Full Time</option>
                          <option value="part_time">Part Time</option>
                          <option value="contract">Contract</option>
                          <option value="intern">Intern</option>
                          <option value="freelance">Freelance</option>
                          <option value="consultant">Consultant</option>
                        </select>
                      </div>

                      {/* Work Location */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Work Location
                        </label>
                        <input
                          className={inputClass}
                          name="work_location"
                          value={formData.work_location}
                          onChange={handleChange}
                          placeholder="Enter work location"
                        />
                      </div>

                      {/* Shift */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Shift
                        </label>
                        <select
                          className={inputClass}
                          name="shift"
                          value={formData.shift}
                          onChange={handleChange}
                        >
                          <option value="">Select shift</option>
                          <option value="day">Day Shift</option>
                          <option value="night">Night Shift</option>
                          <option value="rotational">Rotational Shift</option>
                          <option value="general">General Shift</option>
                          <option value="flexible">Flexible Shift</option>
                        </select>
                      </div>

                    </div>
                  </section>
                )}

                {/* Documents */}
                {step === 6 && (
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Documents</h3>

                    <div className="grid grid-cols-3 md:grid-cols-3 gap-4">

                      {/* Document Type */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Document Type
                        </label>
                        <select
                          className={inputClass}
                          name="document_type"
                          value={formData.document_type}
                          onChange={handleChange}
                        >
                          <option value="">Select document type</option>
                          <option value="aadhaar">Aadhaar Card</option>
                          <option value="pan">PAN Card</option>
                          <option value="passport">Passport</option>
                          <option value="driving_license">Driving License</option>
                          <option value="voter_id">Voter ID</option>
                          <option value="bank_passbook">Bank Passbook</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      {/* Document File */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Document File
                        </label>
                        <input
                          className={inputClass}
                          name="document_file"
                          value={formData.document_file}
                          onChange={handleChange}
                          placeholder="Document file path / name"
                        />
                      </div>

                      {/* Document Number */}
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-gray-600">
                          Document Number
                        </label>
                        <input
                          className={inputClass}
                          name="document_number"
                          value={formData.document_number}
                          onChange={handleChange}
                          placeholder="Enter document number"
                        />
                      </div>

                    </div>
                  </section>
                )}


              </div>

              {/* ===== Sticky Footer ===== */}
              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-300 py-3">
                <div className="flex items-center">

                  <div className="flex-1">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-3 py-1 border rounded bg-white"
                      >
                        Back
                      </button>
                    )}
                  </div>

                  <div className="flex-1 flex justify-center">
                    <span className="text-xs text-gray-500">
                      Page <span className="font-medium">{step}</span> / 6
                    </span>
                  </div>

                  <div className="flex-1 flex justify-end">
                    {step < 6 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-blue-600 text-white px-4 py-1 rounded"
                      >
                        Next
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="bg-green-600 text-white px-6 py-2 rounded"
                      >
                        Create Employee
                      </button>
                    )}
                  </div>

                </div>
              </div>

            </form>

          )}

          {state === "detail_emp" && (
            <div className="bg-slate-100 min-h-[520px] p-6">

              {/* HEADER */}
              <div className="flex justify-between items-center mb-6 pb-3 border-b border-slate-300">
                <div className="flex items-center gap-2">
                  <FaUser className="text-blue-800" />
                  <h3 className="text-2xl font-semibold text-blue-900">
                    Employee Details
                  </h3>
                </div>

                <button
                  onClick={() => {
                    setState("users");
                    setEmployeeDetails(null);
                    setSelectedUserId(null);
                  }}
                  className="flex items-center gap-1 text-sm px-4 py-1.5 border border-blue-800 
                   rounded text-blue-800 hover:bg-blue-100 transition"
                >
                  <IoMdArrowBack />
                  Back
                </button>
              </div>

              {loadingDetails && (
                <div className="flex justify-center items-center h-40 text-gray-500">
                  Loading employee information...
                </div>
              )}

              {!loadingDetails && employeeDetails && (
                <div className="space-y-6">

                  {/* BASIC INFO */}
                  <div className="bg-white shadow-sm rounded-lg border-l-4 border-blue-700 p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <FaUser className="text-blue-700" />
                      <h4 className="text-lg font-semibold text-blue-800">
                        Basic Information
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Name</p>
                        <p className="font-semibold">{employeeDetails.user.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Email</p>
                        <p className="font-semibold flex items-center gap-1">
                          <MdEmail /> {employeeDetails.user.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Designation</p>
                        <p className="font-semibold flex items-center gap-1">
                          <MdWork /> {employeeDetails.designation.designation}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* PERSONAL INFO */}
                  <div className="bg-white shadow-sm rounded-lg border-l-4 border-green-600 p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <FaMapMarkerAlt className="text-green-700" />
                      <h4 className="text-lg font-semibold text-green-700">
                        Personal Information
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                      <div><p className="label text-xs text-gray-500 uppercase">Gender</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.gender}</p></div>
                      <div><p className="label text-xs text-gray-500 uppercase">DOB</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.dob}</p></div>
                      <div><p className="label text-xs text-gray-500 uppercase">Blood Group</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.blood_group}</p></div>
                      <div>
                        <p className="label text-xs text-gray-500 uppercase ">Mobile</p>
                        <p className="value font-semibold flex items-center gap-1">
                          <MdPhone /> {employeeDetails.personal_info.mobile_number}
                        </p>
                      </div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Personal Email</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.personal_email}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Emergency Contact</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.emergency_contact}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Marital Status</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.marital_status}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">City</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.city}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">State</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.state}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Pin Code</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.pin_code}</p></div>

                      <div className="md:col-span-3">
                        <p className="label  text-xs text-gray-500 uppercase">Current Address</p>
                        <p className="value font-semibold flex items-center gap-1">{employeeDetails.personal_info.current_address}</p>
                      </div>
                    </div>
                  </div>

                  {/* PROFESSIONAL INFO */}
                  <div className="bg-white shadow-sm rounded-lg border-l-4 border-purple-600 p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <FaBriefcase className="text-purple-700" />
                      <h4 className="text-lg font-semibold text-purple-700">
                        Professional Information
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                      <div><p className="label text-xs text-gray-500 uppercase">Primary Skill</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.primary_skill}</p></div>
                      <div><p className="label text-xs text-gray-500 uppercase">Skill Level</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.skill_level}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Experience (Years)</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.total_experience_year}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Probation (Months)</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.probation_period_months}</p></div>
                      <div><p className="label  text-xs text-gray-500 uppercase">Confirmation Date</p><p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.confirmation_date}</p></div>

                      <div className="md:col-span-3">
                        <p className="label text-xs text-gray-500 uppercase">Current Responsibility</p>
                        <p className="value font-semibold flex items-center gap-1">{employeeDetails.professional_info.current_responsibility}</p>
                      </div>
                    </div>
                  </div>

                  {/* EDUCATION + DOCUMENT */}
                  <div className="grid md:grid-cols-2 gap-6">

                    <div className="bg-white shadow-sm rounded-lg border-l-4 border-teal-600 p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <FaGraduationCap className="text-teal-700" />
                        <h4 className="text-lg font-semibold text-teal-700">
                          Education Information
                        </h4>
                      </div>

                      <p className="label  text-xs text-gray-500 uppercase">Highest Qualification</p>
                      <p className="value font-semibold flex items-center gap-1">{employeeDetails.education_info.highest_qualification}</p>
                      <p className="label mt-2  text-xs text-gray-500 uppercase">Course Type</p>
                      <p className="value font-semibold flex items-center gap-1" >{employeeDetails.education_info.course_type}</p>
                      <p className="label mt-2 text-xs text-gray-500 uppercase">Education Status</p>
                      <p className="value font-semibold flex items-center gap-1">{employeeDetails.education_info.education_status}</p>
                    </div>

                    <div className="bg-white shadow-sm rounded-lg border-l-4 border-red-600 p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <FaFileAlt className="text-red-700" />
                        <h4 className="text-lg font-semibold text-red-700">
                          Document Information
                        </h4>
                      </div>

                      <p className="label text-xs text-gray-500 uppercase">Document Type</p>
                      <p className="value font-semibold flex items-center gap-1">{employeeDetails.document_info.document_type}</p>
                      <p className="label mt-2  text-xs text-gray-500 uppercase">Document Number</p>
                      <p className="value font-semibold flex items-center gap-1">{employeeDetails.document_info.document_number}</p>
                      <p className="label mt-2  text-xs text-gray-500 uppercase">Document File</p>
                      <p className="value break-all font-semibold flex items-center gap-1">{employeeDetails.document_info.document_file}</p>
                    </div>

                  </div>

                </div>
              )}
            </div>
          )}

          {
            state === "trash_user" && (
              <div className="w-full border border-gray-300 rounded">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-gray-600 border-b border-gray-300 bg-gray-100">
                      <th className="relative px-4 py-3 text-left font-medium">{t("HASH")}</th>

                      <th>{t("ACTION")}</th>

                      <th className="relative px-4 py-3 text-left font-medium">{t("NAME")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("EMAIL")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("ROLE")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>


                      <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("CREATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_AT")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                      <th className="relative px-4 py-3 text-left font-medium">{t("UPDATED_BY")}
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" /></th>



                      <th className="relative px-4 py-3 text-left font-medium">{t("STATUS")}</th>


                      <th className="relative px-4 py-3 text-left font-medium">Archived_at
                        <span className="absolute right-0 top-2 bottom-2 w-px bg-gray-300" />
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {trashUser.map((u, index) => (
                      <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50 bg-gray-100 transition">
                        <td className="p-1 text-xs text-left">{index + 1}</td>

                        <td className="px-4 py-1 text-xs">
                          <div className="flex justify-center">
                            <div className="relative group">

                              {/* MAIN GROUP BUTTON */}
                              <button className="p-1 rounded hover:bg-gray-200">
                                <BsThreeDotsVertical size={18} />
                              </button>

                              {/* DROPDOWN */}
                              <div
                                className="absolute mt-1 left-7 top-2 w-26 bg-white border border-solid border-black rounded shadow-lg
                     opacity-0 invisible group-hover:opacity-100 group-hover:visible
                     transition-all duration-150 z-50"
                              >


                                {/* DELETE USER */}

                                <button
                                  onClick={() => deleteUserRoleHandler(u.id)}
                                  className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-red-50 text-red-600"
                                >
                                  <MdDelete size={16} />
                                  Delete
                                </button>


                                <button
                                  onClick={() => handleTrashRestore(u.id)}
                                  className="flex items-center gap-2 w-full px-3 py-2 rounded font-medium text-xs
                         hover:bg-yellow-50 text-yellow-600"
                                >
                                  <MdRestoreFromTrash size={16} />
                                  Restore
                                </button>

                              </div>

                            </div>
                          </div>
                        </td>


                        <td className="px-4 py-1 text-xs">{u.name}</td>

                        <td className="px-4 py-1 text-xs">{u.email}</td>
                        <td className="px-4 py-1 text-xs">
                          {u.roles.length > 0 ? (
                            <span className=" py-1  text-xs font-bold rounded-full">
                              {u.roles[0].name}
                            </span>
                          ) : (
                            <span className="text-gray-400 text-sm ">No Role</span>
                          )}
                        </td>


                        <td className="px-4 py-1 text-xs">{u.created_at ? new Date(u.created_at).toLocaleString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }) : "-"}</td>

                        <td className='px-4 py-1 text-xs'>{u.created_by}</td>

                        <td className="px-4 py-1 text-xs">{u.
                          updated_at ? new Date(u.
                            updated_at).toLocaleString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }) : "-"}</td>

                        <td className='px-4 py-1 text-xs'>{u.
                          updated_by
                        }</td>

                        <td className='px-4 py-1 text-xs'>{u.is_active ? (
                          <span className="text-green-600 text-xs">🟢 Active now</span>
                        ) : (
                          <span className="text-gray-500 text-xs">
                            🔴 Inactive {timeAgo(u.last_logout_at)}
                          </span>
                        )}</td>



                        <td className="px-4 py-1 text-xs">{u.archived_at
                          ? new Date(u.archived_at
                          ).toLocaleString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }) : "-"}</td>



                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>

            )
          }



        </main>
      </div >
    </div >
  );
};

export default Dashboard;
