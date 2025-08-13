import GenericCrudPage from '../../../components/common/crud/GenericCrudPage.jsx';
import {
  getJobs,
  addJob,
  editJob,
  deleteJob,
  resetStatus
} from '../../../features/job title/jobTitlesSlice.js';

export default function JobTitlesPage() {
  return (
    <GenericCrudPage
      title="إدارة المسميات الوظيفية"
      fetchAction={getJobs}
      addAction={addJob}
      editAction={editJob}
      deleteAction={deleteJob}
      resetStatusAction={resetStatus}
      selectData={(state) => state.jobTitles.jobTitles}
      selectLoading={(state) => state.jobTitles.loading}
      selectError={(state) => state.jobTitles.error}
      selectSuccess={(state) => state.jobTitles.success}
      columns={[
        { key: 'name', label: 'اسم الوظيفة' }
      ]}
      formFields={[
        { 
          key: 'name', 
          label: 'اسم الوظيفة', 
          placeholder: 'اسم الوظيفة',
          required: true 
        }
      ]}
    />
  );
}