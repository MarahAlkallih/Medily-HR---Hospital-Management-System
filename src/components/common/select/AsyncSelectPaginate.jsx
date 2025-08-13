// components/common/select/AsyncSelectPaginate.jsx
import React from 'react';
import { AsyncPaginate } from 'react-select-async-paginate';
import { components } from 'react-select';
import PropTypes from 'prop-types';
import './AsyncSelectPaginate.css';

const AsyncSelectPaginate = ({
                                 value,
                                 onChange,
                                 loadOptions,
                                 placeholder = 'اختر...',
                                 isDisabled = false,
                                 error = '',
                                 debounceTimeout = 500,
                                 noOptionsMessage,
                                 renderOption,
                             }) => {
    const customComponents = {
        Option: ({ data, ...props }) => (
            <components.Option {...props}>
                {renderOption ? renderOption(data) : data.label}
            </components.Option>
        ),
        SingleValue: (props) => (
            <components.SingleValue {...props}>
                {props.data.label}
            </components.SingleValue>
        ),
    };

    const loadOptionsHandler = async (inputValue, loadedOptions, { page }) => {
        const response = await loadOptions(inputValue, page);
        return {
            options: response.data,
            hasMore: response.hasMore,
            additional: {
                page: page + 1,
            },
        };
    };

    return (
        <div className="async-select-wrapper">
            <AsyncPaginate
                value={value}
                onChange={onChange}
                loadOptions={loadOptionsHandler}
                additional={{ page: 1 }}
                placeholder={placeholder}
                isDisabled={isDisabled}
                debounceTimeout={debounceTimeout}
                noOptionsMessage={noOptionsMessage}
                components={customComponents}
            />
            {error && <div className="select-error-message">{error}</div>}
        </div>
    );
};

AsyncSelectPaginate.propTypes = {
    value: PropTypes.any,
    onChange: PropTypes.func.isRequired,
    loadOptions: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
    isDisabled: PropTypes.bool,
    error: PropTypes.string,
    debounceTimeout: PropTypes.number,
    noOptionsMessage: PropTypes.func,
    renderOption: PropTypes.func,
};

export default AsyncSelectPaginate;
