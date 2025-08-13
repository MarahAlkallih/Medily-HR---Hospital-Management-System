import GenericCrudPage from '../../../components/common/crud/GenericCrudPage.jsx';
import {
  getAQ,
  addAQ,
  editAQ,
  deleteAQ,
  resetStatus
} from '../../../features/academic qualifications/aqSlice.js';

const qualificationTypes = [
  { value: 'certificate', label: 'شهادة' },
  { value: 'specialization', label: 'تخصص' },
  { value: 'subspecialty', label: 'تخصص فرعي' },
];

const formatType = (value) => {
  const typeMap = {
    'certificate': 'شهادة',
    'specialization': 'تخصص',
    'subspecialty': 'تخصص فرعي'
  };
  return typeMap[value] || value;
};

export default function QualificationsPage() {
  return (
    <GenericCrudPage
      title="إدارة المؤهلات الوظيفية"
      fetchAction={getAQ}
      addAction={addAQ}
      editAction={editAQ}
      deleteAction={deleteAQ}
      resetStatusAction={resetStatus}
      selectData={(state) => state.qualifications.aq}
      selectLoading={(state) => state.qualifications.loading}
      selectError={(state) => state.qualifications.error}
      selectSuccess={(state) => state.qualifications.success}
      columns={[
        { key: 'name', label: 'اسم المؤهل' },
        { 
          key: 'type', 
          label: 'النوع',
          render: (item) => formatType(item.type)
        }
      ]}
      formFields={[
        { 
          key: 'name', 
          label: 'اسم المؤهل', 
          placeholder: 'اسم المؤهل',
          required: true 
        },
        {
          key: 'type',
          label: 'نوع المؤهل',
          type: 'select',
          options: qualificationTypes,
          required: true
        }
      ]}
    />
  );
}