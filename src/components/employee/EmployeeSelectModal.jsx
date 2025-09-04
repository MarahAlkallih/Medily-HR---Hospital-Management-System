// components/employees/EmployeeSelect.jsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import AsyncSelectPaginate from '../common/select/AsyncSelectPaginate.jsx';
import { fetchEmp } from '../../features/employees/EmpSlice.js';
import './empSelectModal.css';

const EmployeeSelect = ({ onSelect, disabled, error }) => {
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const dispatch = useDispatch();

    const loadEmployees = async (inputValue = '', page = 1) => {
        try {
            const limit = 10;
            const action = await dispatch(fetchEmp({
                page,
                limit,
                name: inputValue
            }));
            const result = action.payload;

            return {
                data: (result.data || []).map(emp => ({
                    ...emp,
                    label: emp.full_name,
                    value: emp.id,
                })),
                hasMore: result.totalPages && page < result.totalPages,
            };
        } catch (error) {
            console.error('فشل تحميل الموظفين:', error);
            return {
                data: [],
                hasMore: false,
            };
        }
    };

    const handleChange = (employee) => {
        setSelectedEmployee(employee);
        onSelect(employee);
    };

    return (
        <AsyncSelectPaginate
            value={selectedEmployee}
            onChange={handleChange}
            loadOptions={loadEmployees}
            placeholder="اختر موظفاً..."
            isDisabled={disabled}
            error={error}
            debounceTimeout={300} // Set debounce to 300ms
            renderOption={(e) => (
                <div>
                    <strong>{e.full_name}</strong>
                    <div style={{ fontSize: '0.8em', color: '#666' }}>{e.jobTitle?.name}</div>
                    <div style={{ fontSize: '0.8em', color: '#666' }}>{e.national_number}</div>
                </div>
            )}
            noOptionsMessage={({ inputValue }) =>
                inputValue ? 'لم يتم العثور على موظفين' : 'ابدأ بالكتابة للبحث'
            }
        />
    );
};

export default EmployeeSelect;
