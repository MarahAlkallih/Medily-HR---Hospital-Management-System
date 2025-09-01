// components/common/select/AsyncSelectPaginate.jsx
import React, { useState, useEffect, useRef } from 'react';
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
                                 debounceTimeout = 300,
                                 noOptionsMessage,
                                 renderOption,
                             }) => {
    const [inputValue, setInputValue] = useState('');
    const [debouncedInputValue, setDebouncedInputValue] = useState('');
    const timeoutRef = useRef(null);


    useEffect(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            setDebouncedInputValue(inputValue);
        }, debounceTimeout);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [inputValue, debounceTimeout]);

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

    const loadOptionsHandler = async (searchValue, loadedOptions, { page }) => {
        const response = await loadOptions(debouncedInputValue, page);
        return {
            options: response.data,
            hasMore: response.hasMore,
            additional: {
                page: page + 1,
            },
        };
    };

    const handleInputChange = (newValue) => {
        setInputValue(newValue);
    };

    return (
        <div className="async-select-wrapper">
            <AsyncPaginate
                value={value}
                onChange={onChange}
                onInputChange={handleInputChange}
                loadOptions={loadOptionsHandler}
                additional={{ page: 1 }}
                placeholder={placeholder}
                isDisabled={isDisabled}
                debounceTimeout={0}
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
