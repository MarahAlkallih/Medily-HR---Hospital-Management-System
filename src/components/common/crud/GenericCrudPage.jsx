import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Eye, Pencil, Trash2, RefreshCw } from 'lucide-react';
import ConfirmModal from '../../global/ConfirmModal';
import PermissionsModal from '../../global/PermissionsModal';
import EditModal from '../../global/EditModel';
import './GenericCrudPage.css';
import { getErrorMessage } from '../../utils/errorMessage';
import useToast from '../../hooks/useToast';

export default function GenericCrudPage({
                                          title,
                                          fetchAction,
                                          addAction,
                                          editAction,
                                          deleteAction,
                                          selectData,
                                          selectLoading,
                                          selectError,
                                          selectSuccess,
                                          columns,
                                          formFields = [],
                                          additionalActions = [],
                                          customComponents = {}
                                        }) {
  const dispatch = useDispatch();
  const data = useSelector(selectData);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const success = useSelector(selectSuccess);


  const [formState, setFormState] = useState({});

  const [editFormState, setEditFormState] = useState({});

  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [permissionsModalOpen, setPermissionsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const { notifyError, notifySuccess, notifyInfo } = useToast();

  useEffect(() => {
    dispatch(fetchAction());
  }, [dispatch, fetchAction]);

  const resetForm = (type = 'add') => {
    const emptyState = {};
    formFields.forEach(field => {
      emptyState[field.key] = '';
    });
    if (type === 'add') setFormState(emptyState);
    else setEditFormState(emptyState);
  };

  const handleAdd = async () => {
    if (!validateForm(formState) || submitting) return;

    setSubmitting(true);
    try {
      await dispatch(addAction(formState)).unwrap();
      notifySuccess('تمت الإضافة بنجاح');
      resetForm('add');
      dispatch(fetchAction());
    } catch (err) {
      notifyError(getErrorMessage(err));
      console.error('تفاصيل الخطأ:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async () => {
    if (!editing) return;

    setSubmitting(true);
    try {
      await dispatch(editAction({ id: editing.id, data: editFormState })).unwrap();
      notifySuccess('تم التعديل بنجاح');
      setEditModalOpen(false);
      resetForm('edit');
      dispatch(fetchAction());
    } catch (err) {
      notifyError(getErrorMessage(err));
      console.error('تفاصيل الخطأ:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTargetId || submitting) return;

    setSubmitting(true);
    try {
      await dispatch(deleteAction(deleteTargetId)).unwrap();
      notifySuccess('تم الحذف بنجاح');
      setConfirmOpen(false);
      dispatch(fetchAction());
    } catch (err) {
      notifyError(getErrorMessage(err));
      console.error('تفاصيل الخطأ:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const validateForm = (state) => {
    for (const field of formFields) {
      if (field.required && !state[field.key]?.trim()) {
        toast.warning(`الرجاء إدخال ${field.label}`);
        return false;
      }
    }
    return true;
  };

  const handleEdit = (item) => {
    setEditing(item);
    const initialFormState = {};
    formFields.forEach(field => {
      initialFormState[field.key] = item[field.key] || '';
    });
    setEditFormState(initialFormState);
    setEditModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteTargetId(id);
    setConfirmOpen(true);
  };

  const handleOpenPermissionsModal = (item) => {
    setSelectedItem(item);
    setPermissionsModalOpen(true);
  };

  const handleRefresh = () => {
    dispatch(fetchAction());
    notifyInfo('تم تحديث البيانات');
  };

  const handleFormChange = (key, value) => {
    setFormState(prev => ({ ...prev, [key]: value }));
  };

  const handleEditFormChange = (key, value) => {
    setEditFormState(prev => ({ ...prev, [key]: value }));
  };

  const filteredData = data.filter(item =>
      columns.some(col =>
          (item[col.key] || '').toString().toLowerCase().includes(search.toLowerCase())
      )
  );

  const handleAdditionalAction = (action, item) => {
    if (action.key === 'permissions') {
      handleOpenPermissionsModal(item);
    } else if (action.handler) {
      action.handler(item);
    }
  };

  const renderFormFields = () => (
      <div className="generic-form-section">
        {formFields.map(field => (
            <div key={field.key} className="generic-input-wrapper">
              {field.type === 'select' ? (
                  <select
                      value={formState[field.key] || ''}
                      onChange={(e) => handleFormChange(field.key, e.target.value)}
                      className="generic-input"
                      disabled={submitting}
                  >
                    <option value="">{field.placeholder || `اختر ${field.label}`}</option>
                    {field.options?.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                    ))}
                  </select>
              ) : (
                  <input
                      type={field.type || 'text'}
                      value={formState[field.key] || ''}
                      onChange={(e) => handleFormChange(field.key, e.target.value)}
                      placeholder={field.placeholder || field.label}
                      className="generic-input"
                      disabled={submitting}
                  />
              )}
            </div>
        ))}
        <button
            onClick={handleAdd}
            className="generic-button"
            disabled={submitting || loading}
        >
          <span>إضافة</span>
        </button>
      </div>
  );

  const renderAdditionalActions = (item) =>
      additionalActions.map(action => (
          <button
              key={action.key}
              onClick={() => handleAdditionalAction(action, item)}
              className={`generic-icon-button generic-icon-${action.color}`}
              title={action.title}
              disabled={submitting}
          >
            <action.icon size={18} />
          </button>
      ));

  return (
      <div className="generic-container">
        <div className="generic-header">
          <h1 className="generic-title">{title}</h1>
          <button
              className="generic-refresh-button"
              onClick={handleRefresh}
              disabled={loading || submitting}
          >
            <RefreshCw size={18} />
            تحديث البيانات
          </button>
        </div>

        <div className="generic-card">{renderFormFields()}</div>

        <div className="generic-table-container">
          <div className="generic-search-card">
            <div className="generic-search-wrapper">
              <input
                  type="text"
                  placeholder="بحث..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="generic-search-input"
                  disabled={loading || submitting}
              />
            </div>
            <div className="generic-count">
              العدد الكلي: <span>{filteredData.length}</span>
            </div>
          </div>

          {loading ? (
              <div className="generic-loading">
                <div className="generic-spinner"></div>
                جاري تحميل البيانات...
              </div>
          ) : (
              <>
                {filteredData.length === 0 ? (
                    <div className="generic-empty">
                      <p>لا توجد بيانات لعرضها</p>
                    </div>
                ) : (
                    <div className="generic-table-wrapper">
                      <table className="generic-table">
                        <thead>
                        <tr>
                          {columns.map(col => (
                              <th key={col.key}>{col.label}</th>
                          ))}
                          <th>الإجراءات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredData.map(item => (
                            <tr key={item.id}>
                              {columns.map(col => (
                                  <td key={`${item.id}-${col.key}`}>
                                    {col.render ? col.render(item) : item[col.key]}
                                  </td>
                              ))}
                              <td>
                                <div className="generic-actions">
                                  <button
                                      onClick={() => toast.info(`عرض: ${item.name}`)}
                                      className="generic-icon-button generic-icon-purple"
                                      title="عرض التفاصيل"
                                      disabled={submitting}
                                  >
                                    <Eye size={18} />
                                  </button>
                                  <button
                                      onClick={() => handleEdit(item)}
                                      className="generic-icon-button generic-icon-green"
                                      title="تعديل"
                                      disabled={submitting}
                                  >
                                    <Pencil size={18} />
                                  </button>
                                  <button
                                      onClick={() => handleDeleteClick(item.id)}
                                      className="generic-icon-button generic-icon-red"
                                      title="حذف"
                                      disabled={submitting}
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                  {renderAdditionalActions(item)}
                                </div>
                              </td>
                            </tr>
                        ))}
                        </tbody>
                      </table>
                    </div>
                )}
              </>
          )}
        </div>

        <ConfirmModal
            isOpen={confirmOpen}
            title="تأكيد الحذف"
            message="هل أنت متأكد من الحذف؟"
            onConfirm={confirmDelete}
            onCancel={() => setConfirmOpen(false)}
            disabled={submitting}
        />

        <EditModal
            open={editModalOpen}
            onClose={() => setEditModalOpen(false)}
            onSubmit={handleEditSubmit}
            title={`تعديل ${title}`}
            {...formFields.reduce((acc, field) => {
              acc[field.key] = editFormState[field.key] || '';
              acc[
                  `set${field.key.charAt(0).toUpperCase() + field.key.slice(1)}`
                  ] = (value) => handleEditFormChange(field.key, value);
              acc[`${field.key}Label`] = field.label;
              return acc;
            }, {})}
        />

        {customComponents.PermissionsModal && (
            <PermissionsModal
                open={permissionsModalOpen}
                onClose={() => setPermissionsModalOpen(false)}
                roleName={selectedItem?.name || ''}
                id={selectedItem?.id || null}
            />
        )}
      </div>
  );
}
