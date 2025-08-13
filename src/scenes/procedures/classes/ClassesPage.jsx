import GenericCrudPage from '../../../components/common/crud/GenericCrudPage.jsx';
import {
  getClasses,
  addClass,
  editClass,
  deleteClass,
  resetStatus
} from '../../../features/classes/ClassSlice.js';

export default function ClassesPage() {
  return (
    <GenericCrudPage
      title="إدارة الفئات"
      fetchAction={getClasses}
      addAction={addClass}
      editAction={editClass}
      deleteAction={deleteClass}
      resetStatusAction={resetStatus}
      selectData={(state) => state.classes.classes}
      selectLoading={(state) => state.classes.loading}
      selectError={(state) => state.classes.error}
      selectSuccess={(state) => state.classes.success}
      columns={[
        { key: 'name', label: 'اسم الفئة' }
      ]}
      formFields={[
        { 
          key: 'name', 
          label: 'اسم الفئة', 
          placeholder: 'اسم الفئة',
          required: true 
        }
      ]}
    />
  );
}
