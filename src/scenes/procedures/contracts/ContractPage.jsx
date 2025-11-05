import React from 'react';
import GenericCrudPage from '../../../components/common/crud/GenericCrudPage.jsx';
import {
    getContracts,
    addContract,
    editContract,
    deleteContract,
    resetStatus
} from '../../../features/contracts/ContractSlice.js';

export default function ContractsPage() {
    return (
        <GenericCrudPage
            title="إدارة أنواع العقود"
            fetchAction={getContracts}
            addAction={addContract}
            editAction={editContract}
            deleteAction={deleteContract}
            selectData={(state) => state.contracts.contracts}
            selectLoading={(state) => state.contracts.loading}
            selectError={(state) => state.contracts.error}
            selectSuccess={(state) => state.contracts.success}
            columns={[
                { key: 'name', label: 'نوع العقد' }
            ]}
            formFields={[
                {
                    key: 'name',
                    label: 'نوع العقد',
                    placeholder: 'أدخل نوع العقد',
                    type: 'text',
                    required: true
                }
            ]}
        />
    );
}