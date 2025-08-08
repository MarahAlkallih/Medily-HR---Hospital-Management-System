import GenericCrudPage from '../../../components/common/crud/GenericCrudPage.jsx';
import { ShieldCheck } from 'lucide-react';
import PermissionsModal from '../../../components/global/PermissionsModal';
import {
  getRoles,
  addRole,
  editRole,
  deleteRole,
  resetStatus
} from '../../../features/admins/roles/RoleSlice.js';

export default function RolesPage() {
  const handlePermissions = (role) => {
    // سيتم التعامل مع هذا في المكون العام
  };

  return (
    <GenericCrudPage
      title="إدارة الأدوار"
      fetchAction={getRoles}
      addAction={addRole}
      editAction={editRole}
      deleteAction={deleteRole}
      resetStatusAction={resetStatus}
      selectData={(state) => state.roles.roles}
      selectLoading={(state) => state.roles.loading}
      selectError={(state) => state.roles.error}
      selectSuccess={(state) => state.roles.success}
      columns={[
        { key: 'name', label: 'اسم الدور' }
      ]}
      formFields={[
        { 
          key: 'name', 
          label: 'اسم الدور', 
          placeholder: 'اسم الدور',
          required: true 
        }
      ]}
      additionalActions={[
        {
          key: 'permissions',
          title: 'إدارة الصلاحيات',
          icon: ShieldCheck,
          color: 'blue',
          handler: handlePermissions
        }
      ]}
      customComponents={{
        PermissionsModal: PermissionsModal
      }}
    />
  );
}